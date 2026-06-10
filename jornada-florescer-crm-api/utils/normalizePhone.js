function normalizePhone(input) {
  if (!input) {
    return null;
  }

  const digits = String(input).replace(/\D/g, "");

  if (!digits) {
    return null;
  }

  let normalized = digits;

  if (normalized.startsWith("0")) {
    normalized = normalized.replace(/^0+/, "");
  }

  if (normalized.startsWith("55")) {
    normalized = normalized.slice(2);
  }

  if (normalized.length < 10 || normalized.length > 11) {
    return null;
  }

  return `55${normalized}`;
}

module.exports = {
  normalizePhone
};
