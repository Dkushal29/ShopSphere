import express from "express";
import {
  createCategory,
  deleteCategory,
  listCategories,
  updateCategory
} from "../controllers/categoryController.js";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";
import {
  createCategoryValidator,
  mongoIdParamValidator,
  updateCategoryValidator
} from "../middleware/validate.js";

const router = express.Router();

router.get("/", listCategories);
router.post("/", protect, adminOnly, createCategoryValidator, createCategory);
router.put("/:id", protect, adminOnly, updateCategoryValidator, updateCategory);
router.delete("/:id", protect, adminOnly, mongoIdParamValidator(), deleteCategory);

export default router;
