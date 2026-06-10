const RESULT_CONFIG = {
  "Mulher no Automático": {
    normalizedResult: "Mulher no Automático",
    journeyPhase: "Mulher no Automático",
    message:
      "🌸 Seu resultado foi: Mulher no Automático. Você tem vivido muito no modo sobrevivência, cuidando de tudo e de todos, mas talvez tenha se afastado de si mesma. O primeiro passo agora é despertar para quem você é e para a vida que deseja construir."
  },
  "Mulher em Despertar": {
    normalizedResult: "Mulher em Despertar",
    journeyPhase: "Mulher em Despertar",
    message:
      "🌷 Seu resultado foi: Mulher em Despertar. Você já percebeu que algo precisa mudar e começou a olhar para si com mais atenção. Agora é hora de transformar essa consciência em direção."
  },
  "Mulher em Reconstrução": {
    normalizedResult: "Mulher em Reconstrução",
    journeyPhase: "Mulher em Reconstrução",
    message:
      "✨ Seu resultado foi: Mulher em Reconstrução. Você está deixando versões antigas para trás e começando a construir uma nova fase com mais clareza, coragem e identidade."
  },
  "Mulher em Florescimento": {
    normalizedResult: "Mulher em Florescimento",
    journeyPhase: "Mulher em Florescimento",
    message:
      "🌿 Seu resultado foi: Mulher em Florescimento. Você já está em movimento e busca fortalecer sua evolução. Agora o próximo passo é manter constância, direção e comunidade."
  }
};

function canonicalizeResult(input) {
  if (!input) {
    return null;
  }

  const cleaned = String(input).trim().toLowerCase();

  const aliases = {
    "mulher no automatico": "Mulher no Automático",
    "mulher no automático": "Mulher no Automático",
    "automatico": "Mulher no Automático",
    "automático": "Mulher no Automático",
    "mulher em despertar": "Mulher em Despertar",
    "despertar": "Mulher em Despertar",
    "mulher em reconstrucao": "Mulher em Reconstrução",
    "mulher em reconstrução": "Mulher em Reconstrução",
    "reconstrucao": "Mulher em Reconstrução",
    "reconstrução": "Mulher em Reconstrução",
    "mulher em florescimento": "Mulher em Florescimento",
    "florescimento": "Mulher em Florescimento"
  };

  return aliases[cleaned] || null;
}

function getResultConfig(result) {
  const canonical = canonicalizeResult(result);

  if (!canonical) {
    return {
      normalizedResult: result || "Resultado não identificado",
      journeyPhase: "A classificar",
      message:
        "🌸 Recebemos sua resposta com carinho. Seu resultado já está sendo preparado para que você receba a melhor orientação para o próximo passo da sua jornada."
    };
  }

  return RESULT_CONFIG[canonical];
}

module.exports = {
  getResultConfig
};
