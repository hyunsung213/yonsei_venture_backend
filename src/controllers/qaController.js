const QA = require("../models/QA");
const asyncHandler = require("../utils/asyncHandler");
const { normalizeBoolean } = require("../utils/payload");

const toQaListItem = (qa) => ({
  title: qa.title,
  state: qa.state,
});

const sanitizeQa = (qa) => {
  const qaJson = typeof qa.toJSON === "function" ? qa.toJSON() : { ...qa };
  delete qaJson.pwd;
  return qaJson;
};

const sanitizeQaDetail = (qa) => {
  const qaJson = sanitizeQa(qa);
  delete qaJson.userId;
  return qaJson;
};

const buildQaPayload = (body) => ({
  ...body,
  isOpen: normalizeBoolean(body.isOpen, true),
  isWave: normalizeBoolean(body.isWave, false),
});

exports.createQA = asyncHandler(async (req, res) => {
  const qa = await QA.create(buildQaPayload(req.body));
  const populatedQa = await QA.findById(qa._id).populate("userId");
  res.status(201).json(sanitizeQa(populatedQa));
});

exports.getWaveQAs = asyncHandler(async (_req, res) => {
  const qas = await QA.find({ isWave: true })
    .select("title state")
    .sort({ createdAt: -1 });

  res.status(200).json(qas.map(toQaListItem));
});

exports.getCommunityQAs = asyncHandler(async (_req, res) => {
  const qas = await QA.find({ isWave: false })
    .select("title state")
    .sort({ createdAt: -1 });

  res.status(200).json(qas.map(toQaListItem));
});

exports.getQAById = asyncHandler(async (req, res) => {
  const qa = await QA.findById(req.params.id).populate("userId");

  if (!qa) {
    return res.status(404).json({ message: "QA not found." });
  }

  const providedPassword = req.query.pw || req.query.password;

  if (!qa.isOpen && qa.pwd && qa.pwd !== providedPassword) {
    return res.status(403).json({ message: "Incorrect password." });
  }

  res.status(200).json(sanitizeQaDetail(qa));
});

exports.updateQA = asyncHandler(async (req, res) => {
  const qa = await QA.findByIdAndUpdate(req.params.id, buildQaPayload(req.body), {
    new: true,
    runValidators: true,
  }).populate("userId");

  if (!qa) {
    return res.status(404).json({ message: "QA not found." });
  }

  res.status(200).json(sanitizeQa(qa));
});

exports.deleteQA = asyncHandler(async (req, res) => {
  const qa = await QA.findByIdAndDelete(req.params.id);

  if (!qa) {
    return res.status(404).json({ message: "QA not found." });
  }

  res.status(200).json({ message: "QA deleted successfully." });
});
