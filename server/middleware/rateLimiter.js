import rateLimit from "express-rate-limit";

/**
 * Rate limiter middleware for authentication routes (login / register)
 * to protect against brute-force credential stuffing and DoS attacks.
 */
export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: process.env.NODE_ENV === "test" ? 1000 : 30, // 30 requests per 15 mins (generous for legitimate users)
  standardHeaders: true, // Return standard RateLimit-* headers
  legacyHeaders: false, // Disable X-RateLimit-* headers
  message: {
    success: false,
    message: "Too many authentication attempts from this IP, please try again after 15 minutes"
  }
});
