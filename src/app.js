const cors = require("cors");
const express = require("express");
const path = require("path");
const routes = require("./routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true
  })
);
app.use(express.json());
app.use("/files", express.static(path.join(process.cwd(), "files")));
app.use("/images", express.static(path.join(process.cwd(), "images")));

app.get("/", (_req, res) => {
  res.status(200).json({ message: "Yonsei Venture Backend API is running." });
});

app.use("/api", routes);

app.use((req, res) => {
  res.status(404).json({ message: `Cannot find ${req.originalUrl}` });
});

app.use(errorHandler);

module.exports = app;
