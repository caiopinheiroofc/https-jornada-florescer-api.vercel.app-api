function sendJson(res, statusCode, payload) {
  res.status(statusCode).json(payload);
}

function extractBearerToken(authorizationHeader) {
  if (!authorizationHeader) {
    return null;
  }

  const normalized = String(authorizationHeader).trim();

  if (normalized.toLowerCase().startsWith("bearer ")) {
    return normalized.slice(7).trim();
  }

  return normalized;
}

function getSecretFromRequest(req) {
  return (
    extractBearerToken(req.headers.authorization) ||
    req.headers["x-webhook-secret"] ||
    req.query.secret ||
    null
  );
}

function normalizeEmail(email) {
  return email ? String(email).trim().toLowerCase() : null;
}

function normalizeSource(source) {
  return source ? String(source).trim() : "Cakto Quiz";
}

function normalizeDate(input) {
  if (!input) {
    return new Date().toISOString();
  }

  const date = new Date(input);
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString();
  }

  return date.toISOString();
}

function serializeAnswers(answers) {
  if (!answers) {
    return "{}";
  }

  if (typeof answers === "string") {
    return answers;
  }

  return JSON.stringify(answers, null, 2);
}

function extractPayload(body) {
  return {
    name: body.nome || body.name || body.fullName,
    email: body.email,
    whatsapp: body.whatsapp || body.phone || body.telefone,
    result: body.resultado || body.result || body.quizResult,
    score: body.pontuacao ?? body.score,
    answers: body.respostas || body.answers,
    source: body.origem || body.source,
    date: body.data || body.createdAt || body.submittedAt
  };
}

function validatePayload(payload) {
  const errors = [];

  if (!payload.name) {
    errors.push("nome is required");
  }

  if (!payload.email && !payload.whatsapp) {
    errors.push("email or whatsapp is required");
  }

  if (!payload.result) {
    errors.push("resultado is required");
  }

  return errors;
}

function getBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }

  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch (_error) {
      return {};
    }
  }

  return {};
}

function healthHandler(_req, res) {
  return sendJson(res, 200, { status: "ok" });
}

async function webhookHandler(req, res) {
  if (req.method && req.method !== "POST") {
    return sendJson(res, 405, {
      status: "error",
      error: "Method not allowed"
    });
  }

  try {
    const { findLead, createLead, updateLead } = require("../services/notion");
    const { buildWhatsappMessage, buildWhatsappLink } = require("../services/whatsapp");
    const { normalizePhone } = require("../utils/normalizePhone");
    const { getResultConfig } = require("../utils/resultMessages");
    const requestSecret = getSecretFromRequest(req);

    if (!process.env.WEBHOOK_SECRET) {
      return sendJson(res, 500, {
        status: "error",
        error: "WEBHOOK_SECRET is not configured on the server"
      });
    }

    if (!requestSecret || requestSecret !== process.env.WEBHOOK_SECRET) {
      return sendJson(res, 401, {
        status: "error",
        error: "Invalid webhook secret"
      });
    }

    const payload = extractPayload(getBody(req));
    const validationErrors = validatePayload(payload);

    if (validationErrors.length > 0) {
      return sendJson(res, 400, {
        status: "error",
        error: "Payload validation failed",
        details: validationErrors
      });
    }

    const normalizedEmail = normalizeEmail(payload.email);
    const normalizedPhone = normalizePhone(payload.whatsapp);

    if (!normalizedPhone && !normalizedEmail) {
      return sendJson(res, 400, {
        status: "error",
        error: "Unable to normalize whatsapp and no valid email was provided"
      });
    }

    const resultConfig = getResultConfig(payload.result);
    const groupLink = process.env.LINK_DO_GRUPO || "[LINK_DO_GRUPO]";
    const whatsappMessage = buildWhatsappMessage(resultConfig.message, groupLink);
    const whatsappLink = normalizedPhone
      ? buildWhatsappLink(normalizedPhone, whatsappMessage)
      : null;

    const leadData = {
      name: String(payload.name).trim(),
      email: normalizedEmail,
      whatsapp: normalizedPhone,
      quizResult: resultConfig.normalizedResult,
      journeyPhase: resultConfig.journeyPhase,
      score: payload.score === undefined || payload.score === null ? null : Number(payload.score),
      source: normalizeSource(payload.source),
      status: "Diagnóstico Recebido",
      entryDate: normalizeDate(payload.date),
      whatsappLink,
      notes: normalizedPhone ? "" : "Lead sem WhatsApp válido para link wa.me.",
      quizAnswersSerialized: serializeAnswers(payload.answers)
    };

    const existingLead = await findLead({
      email: leadData.email,
      whatsapp: leadData.whatsapp
    });

    const notionPage = existingLead
      ? await updateLead(existingLead.id, leadData)
      : await createLead(leadData);

    return sendJson(res, existingLead ? 200 : 201, {
      status: existingLead ? "updated" : "created",
      resultado: resultConfig.normalizedResult,
      faseDaJornada: resultConfig.journeyPhase,
      notionPageId: notionPage.id,
      whatsappLink
    });
  } catch (error) {
    console.error("Webhook error:", error);

    return sendJson(res, 500, {
      status: "error",
      error: "Internal server error",
      details: error.message
    });
  }
}

module.exports = {
  healthHandler,
  webhookHandler
};
