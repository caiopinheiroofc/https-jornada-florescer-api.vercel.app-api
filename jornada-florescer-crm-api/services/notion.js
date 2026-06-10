const { Client } = require("@notionhq/client");
const notionFields = require("../config/notionFields");

const notion = new Client({
  auth: process.env.NOTION_TOKEN
});

function getDatabaseId() {
  if (!process.env.NOTION_DATABASE_ID) {
    throw new Error("NOTION_DATABASE_ID is not configured.");
  }

  return process.env.NOTION_DATABASE_ID;
}

function propertyEqualsFilter(property, value) {
  return {
    property,
    rich_text: {
      equals: value
    }
  };
}

function titleFilter(property, value) {
  return {
    property,
    title: {
      equals: value
    }
  };
}

function emailFilter(property, value) {
  return {
    property,
    email: {
      equals: value
    }
  };
}

function phoneFilter(property, value) {
  return {
    property,
    phone_number: {
      equals: value
    }
  };
}

async function queryByFilter(filter) {
  const response = await notion.databases.query({
    database_id: getDatabaseId(),
    filter,
    page_size: 1
  });

  return response.results[0] || null;
}

async function findLead({ email, whatsapp }) {
  if (whatsapp) {
    const pageByPhone = await queryByFilter(phoneFilter(notionFields.whatsapp, whatsapp));
    if (pageByPhone) {
      return pageByPhone;
    }
  }

  if (email) {
    const pageByEmail = await queryByFilter(emailFilter(notionFields.email, email));
    if (pageByEmail) {
      return pageByEmail;
    }
  }

  return null;
}

function safeString(value) {
  if (value === undefined || value === null) {
    return "";
  }

  return String(value);
}

function buildProperties(lead) {
  return {
    [notionFields.title]: {
      title: [
        {
          text: {
            content: safeString(lead.name || "Lead sem nome")
          }
        }
      ]
    },
    [notionFields.email]: {
      email: lead.email || null
    },
    [notionFields.whatsapp]: {
      phone_number: lead.whatsapp || null
    },
    [notionFields.result]: {
      rich_text: [
        {
          text: {
            content: safeString(lead.quizResult)
          }
        }
      ]
    },
    [notionFields.journeyPhase]: {
      rich_text: [
        {
          text: {
            content: safeString(lead.journeyPhase)
          }
        }
      ]
    },
    [notionFields.score]: {
      number: typeof lead.score === "number" ? lead.score : null
    },
    [notionFields.source]: {
      rich_text: [
        {
          text: {
            content: safeString(lead.source || "Cakto Quiz")
          }
        }
      ]
    },
    [notionFields.status]: {
      rich_text: [
        {
          text: {
            content: safeString(lead.status || "Diagnóstico Recebido")
          }
        }
      ]
    },
    [notionFields.entryDate]: {
      date: {
        start: lead.entryDate
      }
    },
    [notionFields.whatsappLink]: {
      url: lead.whatsappLink || null
    },
    [notionFields.notes]: {
      rich_text: lead.notes
        ? [
            {
              text: {
                content: safeString(lead.notes)
              }
            }
          ]
        : []
    },
    [notionFields.quizAnswers]: {
      rich_text: [
        {
          text: {
            content: safeString(lead.quizAnswersSerialized)
          }
        }
      ]
    }
  };
}

async function createLead(lead) {
  const response = await notion.pages.create({
    parent: {
      database_id: getDatabaseId()
    },
    properties: buildProperties(lead)
  });

  return response;
}

async function updateLead(pageId, lead) {
  const response = await notion.pages.update({
    page_id: pageId,
    properties: buildProperties(lead)
  });

  return response;
}

module.exports = {
  findLead,
  createLead,
  updateLead
};
