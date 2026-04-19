const mongoose = require("mongoose");
const modelOptions = require("../utils/modelOptions");

const etcSchema = new mongoose.Schema(
  {
    where: {
      type: String,
      required: true,
      trim: true,
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  modelOptions,
);

module.exports = mongoose.model("Etc", etcSchema);
