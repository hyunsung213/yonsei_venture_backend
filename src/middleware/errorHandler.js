const errorHandler = (err, _req, res, _next) => {
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed.",
      errors: Object.values(err.errors).map((error) => error.message)
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid resource id format." });
  }

  if (err.name === "MulterError") {
    return res.status(400).json({ message: err.message });
  }

  if (err.message) {
    if (
      err.message.includes("Invalid file extension") ||
      err.message.includes("Unsupported file field")
    ) {
      return res.status(400).json({ message: err.message });
    }
  }

  console.error(err);
  return res.status(500).json({ message: "Internal server error." });
};

module.exports = errorHandler;
