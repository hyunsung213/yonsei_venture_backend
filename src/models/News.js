const mongoose = require("mongoose");
const modelOptions = require("../utils/modelOptions");

const newsSchema = new mongoose.Schema(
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
    imgs: {
      type: [String],
      default: [],
    },
    url: {
      type: String,
      trim: true,
      default: "",
    },
  },
  modelOptions,
);

module.exports = mongoose.model("News", newsSchema);
