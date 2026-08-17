import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { AppError } from "../utils/AppError.js";

export async function dashboard(req, res) {
  const [products, orders, users, revenue] = await Promise.all([
    Product.countDocuments(),
    Order.countDocuments(),
    User.countDocuments({ role: "customer" }),
    Order.aggregate([
      { $match: { orderStatus: { $ne: "Cancelled" } } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } }
    ])
  ]);

  res.json({
    success: true,
    stats: {
      products,
      orders,
      customers: users,
      revenue: revenue[0]?.total || 0
    }
  });
}

export async function allOrders(req, res) {
  const orders = await Order.find()
    .populate("user", "name email")
    .sort({ createdAt: -1 });

  res.json({ success: true, orders, count: orders.length });
}

export async function updateOrderStatus(req, res) {
  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { orderStatus: status },
    { new: true }
  ).populate("user", "name email");

  if (!order) throw new AppError("Order not found", 404);
  res.json({ success: true, order });
}
