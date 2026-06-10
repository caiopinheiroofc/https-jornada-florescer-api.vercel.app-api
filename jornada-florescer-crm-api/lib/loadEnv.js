function loadEnv() {
  try {
    require("dotenv").config();
  } catch (_error) {
    // In serverless environments like Vercel, env vars are injected by the platform.
  }
}

module.exports = {
  loadEnv
};
