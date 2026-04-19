const express = require("express");
const controller = require("../controllers/requestController");
const { createUploadMiddleware } = require("../middleware/uploadFactory");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
const uploadRequest = createUploadMiddleware({
  modelName: "request",
  fields: [
    {
      name: "files",
      kind: "files",
      maxCount: 10,
      extensions: [
        ".hwp",
        ".hwpx",
        ".pdf",
        ".doc",
        ".docx",
        ".xls",
        ".xlsx",
        ".ppt",
        ".pptx",
      ],
    },
  ],
});

router
  .route("/")
  .post(requireAuth, uploadRequest, controller.createRequest)
  .get(controller.getRequests);
router
  .route("/:id")
  .get(controller.getRequestById)
  .put(requireAuth, uploadRequest, controller.updateRequest)
  .delete(requireAuth, controller.deleteRequest);
router.route("/:id/status").put(requireAuth, controller.updateRequestStatus);

module.exports = router;
