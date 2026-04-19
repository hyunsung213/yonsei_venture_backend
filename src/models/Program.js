const mongoose = require("mongoose");
const modelOptions = require("../utils/modelOptions");

const programSchema = new mongoose.Schema(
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
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    capacity: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    poster: {
      type: String,
      trim: true,
      default: "",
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
    hashTags: {
      type: [String],
      default: [],
    },
  },
  modelOptions,
);

module.exports = mongoose.model("Program", programSchema);
