import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { AppError } from "../utils/AppError.js";

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    address: user.address,
    role: user.role
  };
}

export async function register(req, res) {
  const { name, email, password } = req.body;

  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) {
    throw new AppError("Email is already registered", 409);
  }

  const user = await User.create({ name, email, password });
  res.status(201).json({
    success: true,
    token: generateToken(user._id),
    user: publicUser(user)
  });
}

export async function login(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError("Invalid email or password", 401);
  }

  res.json({
    success: true,
    token: generateToken(user._id),
    user: publicUser(user)
  });
}

export async function me(req, res) {
  res.json({
    success: true,
    user: publicUser(req.user)
  });
}
