const mongoose = require("mongoose");
const modelOptions = require("../utils/modelOptions");

const commentSchema = new mongoose.Schema(
  {
    requestId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Request",
    },
    qaId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "QA",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    comment: {
      type: String,
      trim: true,
      default: "",
    },
  },
  modelOptions,
);

module.exports = mongoose.model("Comment", commentSchema);
