const express = require("express");
const controller = require("../controllers/programController");
const { createUploadMiddleware } = require("../middleware/uploadFactory");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
const uploadProgram = createUploadMiddleware({
  modelName: "program",
  fields: [
    {
      name: "poster",
      kind: "images",
      maxCount: 1,
      extensions: [".png", ".jpg", ".jpeg", ".webp"],
    },
    {
      name: "files",
      kind: "files",
      maxCount: 10,
      extensions: [".hwp", ".hwpx", ".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx"],
    },
  ],
});

router
  .route("/")
  .post(requireAuth, uploadProgram, controller.createProgram)
  .get(controller.getPrograms);
router
  .route("/:id")
  .get(controller.getProgramById)
  .put(requireAuth, uploadProgram, controller.updateProgram)
  .delete(requireAuth, controller.deleteProgram);

module.exports = router;
