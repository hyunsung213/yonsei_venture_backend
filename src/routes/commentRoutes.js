const express = require("express");
const controller = require("../controllers/commentController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.route("/").post(requireAuth, controller.createComment).get(controller.getComments);
router
  .route("/:id")
  .get(controller.getCommentById)
  .put(requireAuth, controller.updateComment)
  .delete(requireAuth, controller.deleteComment);

module.exports = router;
