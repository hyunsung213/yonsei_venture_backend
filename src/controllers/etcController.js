const Etc = require("../models/Etc");
const asyncHandler = require("../utils/asyncHandler");
const { parseJsonField } = require("../utils/payload");

const buildEtcPayload = (body) => {
  const payload = { ...body };

  if (typeof payload.data === "string") {
    payload.data = parseJsonField(payload.data, payload.data);
  }

  return payload;
};

exports.createEtc = asyncHandler(async (req, res) => {
  const etc = await Etc.create(buildEtcPayload(req.body));
  res.status(201).json(etc);
});

exports.getEtcItems = asyncHandler(async (_req, res) => {
  const etcItems = await Etc.find().sort({ createdAt: -1 });
  res.status(200).json(etcItems);
});

exports.getEtcByWhere = asyncHandler(async (req, res) => {
  const where = req.query.where;

  if (!where) {
    return res.status(400).json({ message: "where query is required." });
  }

  const etc = await Etc.findOne({ where });

  if (!etc) {
    return res.status(404).json({ message: "Etc data not found." });
  }

  res.status(200).json(etc);
});

exports.getEtcById = asyncHandler(async (req, res) => {
  const etc = await Etc.findById(req.params.id);

  if (!etc) {
    return res.status(404).json({ message: "Etc data not found." });
  }

  res.status(200).json(etc);
});

exports.updateEtcByWhere = asyncHandler(async (req, res) => {
  const where = req.query.where;

  if (!where) {
    return res.status(400).json({ message: "where query is required." });
  }

  const payload = buildEtcPayload({
    ...req.body,
    where,
  });

  const etc = await Etc.findOneAndUpdate({ where }, payload, {
    new: true,
    runValidators: true,
    upsert: true,
    setDefaultsOnInsert: true,
  });

  res.status(200).json(etc);
});

exports.updateEtc = asyncHandler(async (req, res) => {
  const etc = await Etc.findByIdAndUpdate(req.params.id, buildEtcPayload(req.body), {
    new: true,
    runValidators: true,
  });

  if (!etc) {
    return res.status(404).json({ message: "Etc data not found." });
  }

  res.status(200).json(etc);
});

exports.deleteEtc = asyncHandler(async (req, res) => {
  const etc = await Etc.findByIdAndDelete(req.params.id);

  if (!etc) {
    return res.status(404).json({ message: "Etc data not found." });
  }

  res.status(200).json({ message: "Etc deleted successfully." });
});
