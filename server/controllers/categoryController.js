import Category from "../models/Category.js";
import { AppError } from "../utils/AppError.js";

export async function listCategories(req, res) {
  const categories = await Category.find().sort({ name: 1 });
  res.json({ success: true, categories, count: categories.length });
}

export async function createCategory(req, res) {
  const { name, slug, description, image } = req.body;

  const category = await Category.create({ name, slug, description, image });
  res.status(201).json({ success: true, category });
}

export async function updateCategory(req, res) {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  if (!category) throw new AppError("Category not found", 404);
  res.json({ success: true, category });
}

export async function deleteCategory(req, res) {
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) throw new AppError("Category not found", 404);
  res.json({ success: true, message: "Category deleted" });
}
