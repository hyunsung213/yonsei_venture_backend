const express = require("express");
const controller = require("../controllers/qaController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.route("/wave").get(controller.getWaveQAs);
router.route("/community").get(controller.getCommunityQAs);
router.route("/").post(requireAuth, controller.createQA);
router
  .route("/:id")
  .get(controller.getQAById)
  .put(requireAuth, controller.updateQA)
  .delete(requireAuth, controller.deleteQA);
module.exports = router;
