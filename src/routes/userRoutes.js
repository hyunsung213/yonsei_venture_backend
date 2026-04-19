const express = require("express");
const controller = require("../controllers/userController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

router
  .route("/")
  .post(requireAuth, requireRole("super"), controller.createUser)
  .get(requireAuth, requireRole("super"), controller.getUsers);

router
  .route("/:id")
  .get(requireAuth, controller.getUserById)
  .put(requireAuth, controller.updateUser)
  .delete(requireAuth, requireRole("super"), controller.deleteUser);

module.exports = router;
