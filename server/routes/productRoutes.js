import express from "express";
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct
} from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import {
  createProductValidator,
  mongoIdParamValidator,
  updateProductValidator
} from "../middleware/validate.js";

const router = express.Router();

router.get("/", listProducts);
router.get("/:id", mongoIdParamValidator(), getProduct);
router.post("/", protect, adminOnly, createProductValidator, createProduct);
router.put("/:id", protect, adminOnly, updateProductValidator, updateProduct);
router.delete("/:id", protect, adminOnly, mongoIdParamValidator(), deleteProduct);

export default router;
