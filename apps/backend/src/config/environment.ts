import dotenv from "dotenv";

dotenv.config();

export const config = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: parseInt(process.env.PORT || "3000", 10),

  // Database
  MONGODB_URI: process.env.MONGODB_URI || "mongodb://localhost:27017/biteware",
  MONGODB_URI_TEST:
    process.env.MONGODB_URI_TEST || "mongodb://localhost:27017/biteware_test",

  // JWT
  JWT_SECRET: (process.env.JWT_SECRET ||
    "your-default-secret-change-in-production") as string,
  JWT_EXPIRES_IN: (process.env.JWT_EXPIRES_IN || "7d") as string,
  JWT_REFRESH_SECRET: (process.env.JWT_REFRESH_SECRET ||
    "your-refresh-secret") as string,
  JWT_REFRESH_EXPIRES_IN: (process.env.JWT_REFRESH_EXPIRES_IN ||
    "30d") as string,

  // External APIs
  GOOGLE_MAPS_API_KEY: process.env.GOOGLE_MAPS_API_KEY || "",

  // Email
  EMAIL_SERVICE: process.env.EMAIL_SERVICE || "gmail",
  EMAIL_USER: process.env.EMAIL_USER || "",
  EMAIL_PASS: process.env.EMAIL_PASS || "",

  // Rate Limiting
  RATE_LIMIT_WINDOW_MS: parseInt(
    process.env.RATE_LIMIT_WINDOW_MS || "900000",
    10,
  ),
  RATE_LIMIT_MAX_REQUESTS: parseInt(
    process.env.RATE_LIMIT_MAX_REQUESTS || "100",
    10,
  ),

  // CORS
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5173",
};

const requiredEnvVars = ["JWT_SECRET"] as const;

for (const envVar of requiredEnvVars) {
  if (!config[envVar]) {
    console.error(`Missing required environment variable: ${envVar}`);
    process.exit(1);
  }
}
