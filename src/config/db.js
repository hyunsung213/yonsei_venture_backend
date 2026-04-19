const mongoose = require("mongoose");

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error("MONGODB_URI is not defined in environment variables.");
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDB connected successfully.");
  } catch (error) {
    if (error.message && error.message.includes("authentication failed")) {
      throw new Error(
        "MongoDB authentication failed. Check the Atlas DB user credentials in MONGODB_URI, confirm the user exists, and URL-encode the password if it contains special characters."
      );
    }

    throw error;
  }
};

module.exports = connectDB;
