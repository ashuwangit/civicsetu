const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { z } = require("zod");
const User = require("../models/User");

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["clerk", "admin"]).default("clerk"),
  wardNo: z.number().int().positive(),
});

const baseCookie = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};
const cookieOptions = { ...baseCookie, maxAge: 8 * 60 * 60 * 1000 };

function publicUser(u) {
  return { id: u._id, name: u.name, email: u.email, role: u.role, wardNo: u.wardNo };
}

async function register(req, res) {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Invalid input", errors: parsed.error.issues.map((i) => i.message) });
  }
  const { name, email, password, role, wardNo } = parsed.data;
  if (await User.findOne({ email: email.toLowerCase() })) {
    return res.status(409).json({ message: "Email already registered" });
  }
  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash, role, wardNo });
  res.status(201).json({ user: publicUser(user) });
}

async function login(req, res) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const user = await User.findOne({ email: parsed.data.email.toLowerCase() });
  const ok = user && (await bcrypt.compare(parsed.data.password, user.passwordHash));
  if (!ok) return res.status(401).json({ message: "Invalid email or password" });

  const token = jwt.sign(
    { id: user._id, role: user.role, wardNo: user.wardNo },
    process.env.JWT_SECRET,
    { expiresIn: "8h" }
  );
  res.cookie("token", token, cookieOptions);
  res.json({ user: publicUser(user) });
}

function logout(req, res) {
  res.clearCookie("token", baseCookie);
  res.json({ message: "Signed out" });
}

async function me(req, res) {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(401).json({ message: "Not authenticated" });
  res.json({ user: publicUser(user) });
}

module.exports = { register, login, logout, me };