const express = require("express");
const controller = require("../controllers/placeController");
const { createUploadMiddleware } = require("../middleware/uploadFactory");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
const uploadPlace = createUploadMiddleware({
  modelName: "place",
  fields: [
    {
      name: "imgs",
      kind: "images",
      maxCount: 10,
      extensions: [".png", ".jpg", ".jpeg", ".webp"],
    },
  ],
});

router.route("/").post(requireAuth, uploadPlace, controller.createPlace).get(controller.getPlaces);
router
  .route("/:id")
  .get(controller.getPlaceById)
  .put(requireAuth, uploadPlace, controller.updatePlace)
  .delete(requireAuth, controller.deletePlace);

module.exports = router;
