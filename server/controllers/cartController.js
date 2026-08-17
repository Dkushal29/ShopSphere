import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import { AppError } from "../utils/AppError.js";

async function getOrCreateCart(userId) {
  let cart = await Cart.findOne({ user: userId }).populate("items.product");
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
}

function recalculate(cart) {
  cart.items = (cart.items || []).filter(
    (item) => item.product != null && !item.product.isDeleted
  );
  cart.total = cart.items.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0);
}

export async function getCart(req, res) {
  const cart = await getOrCreateCart(req.user._id);
  recalculate(cart);
  await cart.save();
  await cart.populate("items.product");
  res.json({ success: true, cart });
}

export async function addItem(req, res) {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);

  if (!product) throw new AppError("Product not found", 404);
  if (product.stock < Number(quantity)) throw new AppError("Insufficient stock", 400);

  const cart = await getOrCreateCart(req.user._id);
  cart.items = (cart.items || []).filter((item) => item.product != null);

  const existing = cart.items.find((item) => {
    const pId = item.product?._id ? item.product._id.toString() : item.product?.toString();
    return pId === productId;
  });

  if (existing) {
    const newQuantity = existing.quantity + Number(quantity);
    if (newQuantity > product.stock) {
      throw new AppError("Quantity exceeds available stock", 400);
    }
    existing.quantity = newQuantity;
    existing.price = product.price;
  } else {
    cart.items.push({ product: product._id, quantity: Number(quantity), price: product.price });
  }

  recalculate(cart);
  await cart.save();
  await cart.populate("items.product");
  res.status(201).json({ success: true, cart });
}

export async function updateItem(req, res) {
  const { quantity } = req.body;
  const product = await Product.findById(req.params.productId);

  if (!product) throw new AppError("Product not found", 404);
  if (Number(quantity) < 1 || Number(quantity) > product.stock) {
    throw new AppError("Invalid quantity or exceeds stock", 400);
  }

  const cart = await getOrCreateCart(req.user._id);
  cart.items = (cart.items || []).filter((item) => item.product != null);

  const item = cart.items.find((i) => {
    const pId = i.product?._id ? i.product._id.toString() : i.product?.toString();
    return pId === req.params.productId;
  });

  if (!item) throw new AppError("Item not found in cart", 404);

  item.quantity = Number(quantity);
  item.price = product.price;
  recalculate(cart);
  await cart.save();
  await cart.populate("items.product");
  res.json({ success: true, cart });
}

export async function removeItem(req, res) {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = (cart.items || []).filter((i) => {
    if (!i.product) return false;
    const pId = i.product._id ? i.product._id.toString() : i.product.toString();
    return pId !== req.params.productId;
  });
  recalculate(cart);
  await cart.save();
  await cart.populate("items.product");
  res.json({ success: true, cart });
}

export async function clearCart(req, res) {
  const cart = await getOrCreateCart(req.user._id);
  cart.items = [];
  cart.total = 0;
  await cart.save();
  res.json({ success: true, cart });
}
