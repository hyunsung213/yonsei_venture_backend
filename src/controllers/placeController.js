const Place = require("../models/Place");
const asyncHandler = require("../utils/asyncHandler");
const { normalizeStringArray } = require("../utils/payload");

const buildPlacePayload = (req) => {
  const payload = { ...req.body };
  const imageFiles = req.files?.imgs || [];

  if (imageFiles.length > 0) {
    payload.imgs = imageFiles.map((file) => file.objectKey);
  } else {
    payload.imgs = normalizeStringArray(payload.imgs);
  }

  return payload;
};

exports.createPlace = asyncHandler(async (req, res) => {
  const place = await Place.create(buildPlacePayload(req));
  res.status(201).json(place);
});

exports.getPlaces = asyncHandler(async (_req, res) => {
  const places = await Place.find().sort({ createdAt: -1 });
  res.status(200).json(places);
});

exports.getPlaceById = asyncHandler(async (req, res) => {
  const place = await Place.findById(req.params.id);

  if (!place) {
    return res.status(404).json({ message: "Place not found." });
  }

  res.status(200).json(place);
});

exports.updatePlace = asyncHandler(async (req, res) => {
  const place = await Place.findByIdAndUpdate(req.params.id, buildPlacePayload(req), {
    new: true,
    runValidators: true,
  });

  if (!place) {
    return res.status(404).json({ message: "Place not found." });
  }

  res.status(200).json(place);
});

exports.deletePlace = asyncHandler(async (req, res) => {
  const place = await Place.findByIdAndDelete(req.params.id);

  if (!place) {
    return res.status(404).json({ message: "Place not found." });
  }

  res.status(200).json({ message: "Place deleted successfully." });
});
