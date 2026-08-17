import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true, index: true },
    stock: { type: Number, required: true, min: 0, default: 0 },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    numReviews: { type: Number, min: 0, default: 0 },
    featured: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false, index: true }
  },
  { timestamps: true }
);

// Full-text search index on product name and description
productSchema.index({ name: "text", description: "text" });

// Compound indexes for high-frequency queries
productSchema.index({ isDeleted: 1, category: 1, createdAt: -1 });
productSchema.index({ isDeleted: 1, featured: 1 });
productSchema.index({ isDeleted: 1, price: 1 });
productSchema.index({ isDeleted: 1, rating: -1 });

export default mongoose.model("Product", productSchema);
