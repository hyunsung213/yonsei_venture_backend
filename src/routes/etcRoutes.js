const express = require("express");
const controller = require("../controllers/etcController");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

router
  .route("/")
  .post(requireAuth, requireRole("super"), controller.createEtc)
  .get(controller.getEtcItems);

router
  .route("/name")
  .get(controller.getEtcByWhere)
  .put(requireAuth, requireRole("super"), controller.updateEtcByWhere);

router
  .route("/:id")
  .get(controller.getEtcById)
  .put(requireAuth, requireRole("super"), controller.updateEtc)
  .delete(requireAuth, requireRole("super"), controller.deleteEtc);

module.exports = router;
