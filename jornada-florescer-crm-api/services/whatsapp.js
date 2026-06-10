function buildWhatsappMessage(baseMessage, groupLink) {
  const suffix = `Entre na Comunidade Florescer e continue sua jornada: ${groupLink}`;
  return `${baseMessage}\n\n${suffix}`;
}

function buildWhatsappLink(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

module.exports = {
  buildWhatsappMessage,
  buildWhatsappLink
};
