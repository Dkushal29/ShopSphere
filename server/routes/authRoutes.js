import express from "express";
import { login, me, register } from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";
import { loginValidator, registerValidator } from "../middleware/validate.js";
import { authRateLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();

router.post("/register", authRateLimiter, registerValidator, register);
router.post("/login", authRateLimiter, loginValidator, login);
router.get("/me", protect, me);

export default router;
