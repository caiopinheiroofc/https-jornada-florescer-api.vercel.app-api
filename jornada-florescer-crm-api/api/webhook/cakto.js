const { loadEnv } = require("../../lib/loadEnv");

const { webhookHandler } = require("../../lib/webhookController");

module.exports = async function handler(req, res) {
  loadEnv();
  return webhookHandler(req, res);
};
