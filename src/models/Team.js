const mongoose = require("mongoose");
const modelOptions = require("../utils/modelOptions");

const teamSchema = new mongoose.Schema(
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
    userId: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      trim: true,
      default: "lab",
      enum: ["innovative", "lab1th", "lab2th", "local1th", "local2th"],
    },
  },
  modelOptions,
);

module.exports = mongoose.model("Team", teamSchema);
