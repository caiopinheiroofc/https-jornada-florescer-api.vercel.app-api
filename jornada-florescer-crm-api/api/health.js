const { loadEnv } = require("../lib/loadEnv");

module.exports = function handler(req, res) {
  loadEnv();

  if (req.method && req.method !== "GET") {
    return res.status(405).json({
      status: "error",
      error: "Method not allowed"
    });
  }

  return res.status(200).json({
    status: "ok"
  });
};
