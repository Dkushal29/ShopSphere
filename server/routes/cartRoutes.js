import express from "express";
import {
  addItem,
  clearCart,
  getCart,
  removeItem,
  updateItem
} from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";
import {
  addCartItemValidator,
  mongoIdParamValidator,
  updateCartItemValidator
} from "../middleware/validate.js";

const router = express.Router();

router.use(protect);
router.get("/", getCart);
router.post("/items", addCartItemValidator, addItem);
router.put("/items/:productId", updateCartItemValidator, updateItem);
router.delete("/items/:productId", mongoIdParamValidator("productId"), removeItem);
router.delete("/", clearCart);

export default router;
