import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { AppError } from "../utils/AppError.js";

export async function createOrder(req, res) {
  const { shippingAddress, paymentMethod = "Mock Payment" } = req.body;
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");

  if (!cart || !cart.items || cart.items.length === 0) {
    throw new AppError("Your cart is empty", 400);
  }

  const validItems = cart.items.filter((item) => item.product != null);
  if (validItems.length === 0) {
    cart.items = [];
    cart.total = 0;
    await cart.save();
    throw new AppError("Your cart is empty or items are no longer available", 400);
  }

  for (const item of validItems) {
    if (item.quantity > item.product.stock) {
      throw new AppError(`Insufficient stock for ${item.product.name} (available: ${item.product.stock})`, 400);
    }
  }

  // Snapshot immutable product details at the exact moment of order placement
  const items = validItems.map((item) => ({
    product: item.product._id,
    name: item.product.name,
    image: item.product.image,
    price: item.price,
    quantity: item.quantity
  }));

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress,
    paymentMethod,
    totalAmount
  });

  for (const item of validItems) {
    await Product.findByIdAndUpdate(item.product._id, {
      $inc: { stock: -item.quantity }
    });
  }

  cart.items = [];
  cart.total = 0;
  await cart.save();

  res.status(201).json({ success: true, order });
}

export async function myOrders(req, res) {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, orders, count: orders.length });
}

export async function getOrder(req, res) {
  const order = await Order.findById(req.params.id).populate("user", "name email");

  if (!order) throw new AppError("Order not found", 404);

  const orderUserId = order.user?._id ? order.user._id.toString() : order.user?.toString();
  const currentUserId = req.user?._id ? req.user._id.toString() : req.user?.toString();
  const isOwner = orderUserId === currentUserId;
  if (!isOwner && req.user?.role !== "admin") {
    throw new AppError("Not authorized to view this order", 403);
  }

  res.json({ success: true, order });
}
