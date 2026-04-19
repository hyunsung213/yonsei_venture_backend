const mongoose = require("mongoose");
const modelOptions = require("../utils/modelOptions");

const placeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    describe: {
      type: String,
      required: true,
      trim: true,
    },
    img: {
      type: String,
      default: "",
    },
  },
  modelOptions,
);

module.exports = mongoose.model("Place", placeSchema);
