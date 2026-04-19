const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const { hashPassword } = require("../utils/password");
const { sanitizeUser, sanitizeUsers } = require("../utils/response");

exports.createUser = asyncHandler(async (req, res) => {
  const type = ["general", "wave", "super"].includes(req.body.type) ? req.body.type : "general";
  const user = await User.create({
    ...req.body,
    email: req.body.email?.toLowerCase(),
    type,
    isAdmin: type === "super",
    pwd: hashPassword(req.body.pwd),
  });

  res.status(201).json(sanitizeUser(user));
});

exports.getUsers = asyncHandler(async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.status(200).json(sanitizeUsers(users));
});

exports.getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  res.status(200).json(sanitizeUser(user));
});

exports.updateUser = asyncHandler(async (req, res) => {
  const payload = { ...req.body };

  if (payload.pwd) {
    payload.pwd = hashPassword(payload.pwd);
  }

  if (payload.email) {
    payload.email = payload.email.toLowerCase();
  }

  if (payload.type) {
    payload.isAdmin = payload.type === "super";
  }

  const user = await User.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  res.status(200).json(sanitizeUser(user));
});

exports.deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found." });
  }

  res.status(200).json({ message: "User deleted successfully." });
});
