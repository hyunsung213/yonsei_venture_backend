const mongoose = require("mongoose");
const modelOptions = require("../utils/modelOptions");

const requestSchema = new mongoose.Schema(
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
    use: {
      type: String,
      required: true,
      trim: true,
      default: "etc",
      enum: ["promotion", "prototype", "cloude", "etc"],
    },
    cost: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    files: {
      type: [
        {
          url: {
            type: String,
            required: true,
            trim: true,
          },
          originalName: {
            type: String,
            required: true,
            trim: true,
          },
        },
      ],
      default: [],
    },
    state: {
      type: String,
      required: true,
      trim: true,
      default: "pending",
      enum: ["approved", "rejected", "pending"],
    },
    pwd: {
      type: String,
      trim: true,
    },
    teamId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team",
      required: true,
    },
  },
  modelOptions,
);

module.exports = mongoose.model("Request", requestSchema);
