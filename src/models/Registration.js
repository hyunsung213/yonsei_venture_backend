const mongoose = require("mongoose");
const modelOptions = require("../utils/modelOptions");

const registrationSchema = new mongoose.Schema(
  {
    programId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Program",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      required: true,
      trim: true,
      default: "pending",
      enum: ["pending", "approved", "rejected", "cancelled"],
    },
  },
  modelOptions,
);

registrationSchema.index({ programId: 1, userId: 1 });

module.exports = mongoose.model("Registration", registrationSchema);
