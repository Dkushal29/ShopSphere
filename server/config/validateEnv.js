/**
 * Validate essential environment variables at server startup.
 * Fails fast with clear, actionable error messages if required configuration is missing.
 */
export function validateEnv() {
  const required = ["MONGO_URI", "JWT_SECRET"];
  const missing = required.filter((key) => !process.env[key] || process.env[key].trim() === "");

  if (missing.length > 0) {
    console.error("\n=======================================================");
    console.error("FATAL: Missing required environment variables:");
    missing.forEach((v) => console.error(`  - ${v}`));
    console.error("Please configure them in your server/.env file before starting the server.");
    console.error("=======================================================\n");
    process.exit(1);
  }

  // Warn if JWT_SECRET is too short or insecure in production
  if (process.env.NODE_ENV === "production" && process.env.JWT_SECRET.length < 32) {
    console.warn("WARNING: JWT_SECRET should be at least 32 characters in production.");
  }
}
