const express = require("express");
const controller = require("../controllers/newsController");
const { createUploadMiddleware } = require("../middleware/uploadFactory");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();
const uploadNews = createUploadMiddleware({
  modelName: "news",
  fields: [
    {
      name: "imgs",
      kind: "images",
      maxCount: 10,
      extensions: [".png", ".jpg", ".jpeg", ".webp"],
    },
  ],
});

router.route("/").post(requireAuth, uploadNews, controller.createNews).get(controller.getNews);
router
  .route("/:id")
  .get(controller.getNewsById)
  .put(requireAuth, uploadNews, controller.updateNews)
  .delete(requireAuth, controller.deleteNews);

module.exports = router;
