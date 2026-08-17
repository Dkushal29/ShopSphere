import express from "express";
import {
  createOrder,
  getOrder,
  myOrders
} from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";
import { createOrderValidator, mongoIdParamValidator } from "../middleware/validate.js";

const router = express.Router();

router.use(protect);
router.post("/", createOrderValidator, createOrder);
router.get("/my-orders", myOrders);
router.get("/:id", mongoIdParamValidator(), getOrder);

export default router;
