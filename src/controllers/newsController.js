const News = require("../models/News");
const asyncHandler = require("../utils/asyncHandler");
const { normalizeStringArray } = require("../utils/payload");

const buildNewsPayload = (req) => {
  const payload = { ...req.body };
  const imageFiles = req.files?.imgs || [];

  if (imageFiles.length > 0) {
    payload.imgs = imageFiles.map((file) => file.objectKey);
  } else {
    payload.imgs = normalizeStringArray(payload.imgs);
  }

  return payload;
};

exports.createNews = asyncHandler(async (req, res) => {
  const news = await News.create(buildNewsPayload(req));
  res.status(201).json(news);
});

exports.getNews = asyncHandler(async (_req, res) => {
  const news = await News.find().sort({ createdAt: -1 });
  res.status(200).json(news);
});

exports.getNewsById = asyncHandler(async (req, res) => {
  const news = await News.findById(req.params.id);

  if (!news) {
    return res.status(404).json({ message: "News not found." });
  }

  res.status(200).json(news);
});

exports.updateNews = asyncHandler(async (req, res) => {
  const news = await News.findByIdAndUpdate(req.params.id, buildNewsPayload(req), {
    new: true,
    runValidators: true,
  });

  if (!news) {
    return res.status(404).json({ message: "News not found." });
  }

  res.status(200).json(news);
});

exports.deleteNews = asyncHandler(async (req, res) => {
  const news = await News.findByIdAndDelete(req.params.id);

  if (!news) {
    return res.status(404).json({ message: "News not found." });
  }

  res.status(200).json({ message: "News deleted successfully." });
});
