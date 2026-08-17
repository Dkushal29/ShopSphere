import Product from "../models/Product.js";
import { AppError } from "../utils/AppError.js";

function escapeRegex(text) {
  return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
}

export async function listProducts(req, res) {
  const { search, category, sort, featured } = req.query;
  const filter = { isDeleted: { $ne: true } };

  if (search && search.trim()) {
    const sanitized = escapeRegex(search.trim());
    filter.$or = [
      { name: { $regex: sanitized, $options: "i" } },
      { description: { $regex: sanitized, $options: "i" } }
    ];
  }
  if (category) filter.category = category;
  if (featured === "true") filter.featured = true;

  // Pagination parameters
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limitParam = req.query.limit;
  const limit = limitParam ? Math.max(1, Math.min(100, parseInt(limitParam, 10) || 12)) : 12;
  const skip = (page - 1) * limit;

  const totalCount = await Product.countDocuments(filter);
  const totalPages = Math.ceil(totalCount / limit) || 1;

  let query = Product.find(filter)
    .populate("category", "name slug")
    .skip(skip)
    .limit(limit);

  if (sort === "price-asc") query = query.sort({ price: 1 });
  else if (sort === "price-desc") query = query.sort({ price: -1 });
  else if (sort === "newest") query = query.sort({ createdAt: -1 });
  else if (sort === "rating") query = query.sort({ rating: -1 });
  else query = query.sort({ featured: -1, createdAt: -1 });

  const products = await query;

  res.json({
    success: true,
    products,
    count: products.length,
    total: totalCount,
    pagination: {
      page,
      limit,
      totalCount,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1
    }
  });
}

export async function getProduct(req, res) {
  const product = await Product.findOne({ _id: req.params.id, isDeleted: { $ne: true } }).populate("category", "name slug");

  if (!product) throw new AppError("Product not found", 404);
  res.json({ success: true, product });
}

export async function createProduct(req, res) {
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, product });
}

export async function updateProduct(req, res) {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, isDeleted: { $ne: true } },
    req.body,
    { new: true, runValidators: true }
  ).populate("category", "name slug");

  if (!product) throw new AppError("Product not found", 404);
  res.json({ success: true, product });
}

export async function deleteProduct(req, res) {
  const product = await Product.findOneAndUpdate(
    { _id: req.params.id, isDeleted: { $ne: true } },
    { isDeleted: true },
    { new: true }
  );

  if (!product) throw new AppError("Product not found", 404);
  res.json({ success: true, message: "Product soft deleted successfully" });
}
