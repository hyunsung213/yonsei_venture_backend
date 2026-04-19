const express = require("express");
const controller = require("../controllers/teamController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.route("/").post(requireAuth, controller.createTeam).get(controller.getTeams);
router.route("/user/:userId").get(controller.getTeamsByUserId);
router
  .route("/:id")
  .get(controller.getTeamById)
  .put(requireAuth, controller.updateTeam)
  .delete(requireAuth, controller.deleteTeam);

module.exports = router;
