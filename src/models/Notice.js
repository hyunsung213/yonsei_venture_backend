const mongoose = require("mongoose");
const modelOptions = require("../utils/modelOptions");

const noticeSchema = new mongoose.Schema(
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
    hashTags: {
      type: [String],
      default: [],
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
    isWave: {
      type: Boolean,
      default: false,
    },
  },
  modelOptions,
);

module.exports = mongoose.model("Notice", noticeSchema);
