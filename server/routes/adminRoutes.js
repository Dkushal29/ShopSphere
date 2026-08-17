import express from "express";
import {
  allOrders,
  dashboard,
  updateOrderStatus
} from "../controllers/adminController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import { updateOrderStatusValidator } from "../middleware/validate.js";

const router = express.Router();

router.use(protect, adminOnly);
router.get("/dashboard", dashboard);
router.get("/orders", allOrders);
router.put("/orders/:id/status", updateOrderStatusValidator, updateOrderStatus);

export default router;
