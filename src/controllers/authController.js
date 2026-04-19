const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const { hashPassword, comparePassword } = require("../utils/password");
const { signJwt } = require("../utils/jwt");

const buildAuthResponse = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured.");
  }
  const userId = user._id.toString();
  const type = user.type;
  const token = signJwt(
    {
      userId: userId,
      type: type,
    },
    process.env.JWT_SECRET,
    process.env.JWT_EXPIRES_IN || "7d",
  );

  return {
    token,
    type,
    userId,
  };
};

exports.register = asyncHandler(async (req, res) => {
  const existingUser = await User.findOne({
    email: req.body.email?.toLowerCase(),
  });

  if (existingUser) {
    return res.status(409).json({ message: "Email already exists." });
  }

  const type = ["general", "wave", "super"].includes(req.body.type)
    ? req.body.type
    : "general";
  const user = await User.create({
    ...req.body,
    email: req.body.email?.toLowerCase(),
    type,
    isAdmin: type === "super",
    pwd: hashPassword(req.body.pwd),
  });

  res.status(201).json(buildAuthResponse(user));
});

exports.login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email?.toLowerCase() });

  if (!user || !comparePassword(req.body.pwd || "", user.pwd)) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  res.status(200).json(buildAuthResponse(user));
});

exports.logout = asyncHandler(async (_req, res) => {
  res.status(200).json({
    message: "Logged out successfully.",
    token: null,
  });
});

exports.getMe = asyncHandler(async (req, res) => {
  res.status(200).json(req.user);
});
