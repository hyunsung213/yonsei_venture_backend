const express = require("express");
const authRoutes = require("./authRoutes");
const userRoutes = require("./userRoutes");
const teamRoutes = require("./teamRoutes");
const programRoutes = require("./programRoutes");
const registrationRoutes = require("./registrationRoutes");
const requestRoutes = require("./requestRoutes");
const placeRoutes = require("./placeRoutes");
const noticeRoutes = require("./noticeRoutes");
const qaRoutes = require("./qaRoutes");
const newsRoutes = require("./newsRoutes");
const commentRoutes = require("./commentRoutes");
const etcRoutes = require("./etcRoutes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/user", userRoutes);
router.use("/team", teamRoutes);
router.use("/program", programRoutes);
router.use("/registration", registrationRoutes);
router.use("/request", requestRoutes);
router.use("/place", placeRoutes);
router.use("/notice", noticeRoutes);
router.use("/qa", qaRoutes);
router.use("/news", newsRoutes);
router.use("/comment", commentRoutes);
router.use("/etc", etcRoutes);

module.exports = router;
