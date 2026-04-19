const express = require("express");
const controller = require("../controllers/noticeController");
const { createUploadMiddleware } = require("../middleware/uploadFactory");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
const uploadNotice = createUploadMiddleware({
  modelName: "notice",
  fields: [
    {
      name: "files",
      kind: "files",
      maxCount: 10,
      extensions: [".hwp", ".hwpx", ".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx"],
    },
  ],
});

router.route("/").post(requireAuth, uploadNotice, controller.createNotice).get(controller.getNotices);
router
  .route("/:id")
  .get(controller.getNoticeById)
  .put(requireAuth, uploadNotice, controller.updateNotice)
  .delete(requireAuth, controller.deleteNotice);

module.exports = router;
