const Notice = require("../models/Notice");
const asyncHandler = require("../utils/asyncHandler");
const { parseJsonField, normalizeStringArray, normalizeBoolean } = require("../utils/payload");
const { normalizeUploadedFileName } = require("../utils/fileNameEncoding");

const buildNoticePayload = (req) => {
  const payload = { ...req.body };
  const attachedFiles = req.files?.files || [];

  if (attachedFiles.length > 0) {
    payload.files = attachedFiles.map((file) => ({
      url: file.objectKey,
      originalName: normalizeUploadedFileName(file.originalname),
    }));
  } else if (typeof payload.files === "string") {
    payload.files = parseJsonField(payload.files, []);
  }

  payload.hashTags = normalizeStringArray(payload.hashTags);
  payload.isWave = normalizeBoolean(payload.isWave, false);

  return payload;
};

exports.createNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.create(buildNoticePayload(req));
  res.status(201).json(notice);
});

exports.getNotices = asyncHandler(async (_req, res) => {
  const notices = await Notice.find().sort({ createdAt: -1 });
  res.status(200).json(notices);
});

exports.getNoticeById = asyncHandler(async (req, res) => {
  const notice = await Notice.findById(req.params.id);

  if (!notice) {
    return res.status(404).json({ message: "Notice not found." });
  }

  res.status(200).json(notice);
});

exports.updateNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.findByIdAndUpdate(req.params.id, buildNoticePayload(req), {
    new: true,
    runValidators: true,
  });

  if (!notice) {
    return res.status(404).json({ message: "Notice not found." });
  }

  res.status(200).json(notice);
});

exports.deleteNotice = asyncHandler(async (req, res) => {
  const notice = await Notice.findByIdAndDelete(req.params.id);

  if (!notice) {
    return res.status(404).json({ message: "Notice not found." });
  }

  res.status(200).json({ message: "Notice deleted successfully." });
});
