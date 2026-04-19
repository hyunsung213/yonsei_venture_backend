const express = require("express");
const controller = require("../controllers/registrationController");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.route("/").post(requireAuth, controller.createRegistration).get(controller.getRegistrations);
router
  .route("/:id")
  .get(controller.getRegistrationById)
  .put(requireAuth, controller.updateRegistration)
  .delete(requireAuth, controller.deleteRegistration);

module.exports = router;
