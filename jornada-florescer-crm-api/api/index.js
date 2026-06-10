const { loadEnv } = require("../lib/loadEnv");

loadEnv();

module.exports = function handler(_req, res) {
  return res.status(200).json({
    status: "ok",
    service: "Jornada Florescer CRM API",
    endpoints: ["/health", "/webhook/cakto"]
  });
};
