const mongoose = require("mongoose");
const modelOptions = require("../utils/modelOptions");
const { PHONE_REGEX, EMAIL_REGEX } = require("../utils/validators");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      match: PHONE_REGEX,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: EMAIL_REGEX,
    },
    pwd: {
      type: String,
      required: true,
      trim: true,
    },
    isSocial: {
      type: Boolean,
      required: true,
      default: false,
    },
    type: {
      type: String,
      required: true,
      trim: true,
      default: "general",
      enum: ["general", "wave", "super"],
    },
    studentId: {
      type: String,
      trim: true,
      default: "",
    },
  },
  modelOptions,
);

module.exports = mongoose.model("User", userSchema);
