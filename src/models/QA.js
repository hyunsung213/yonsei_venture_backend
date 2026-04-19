const mongoose = require("mongoose");
const modelOptions = require("../utils/modelOptions");

const qaSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
      default: "대기",
      enum: ["대기", "답변완료"],
    },
    isOpen: {
      type: Boolean,
      required: true,
      default: true,
    },
    pwd: {
      type: String,
      trim: true,
    },
    isWave: {
      type: Boolean,
      required: true,
      default: false,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  modelOptions,
);

module.exports = mongoose.model("QA", qaSchema);
