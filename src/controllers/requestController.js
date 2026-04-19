const Request = require("../models/Request");
const Comment = require("../models/Comment");
const asyncHandler = require("../utils/asyncHandler");
const { parseJsonField } = require("../utils/payload");
const { normalizeUploadedFileName } = require("../utils/fileNameEncoding");

const normalizeRequestUse = (value) => {
  const allowed = ["promotion", "prototype", "cloude", "etc"];
  return allowed.includes(value) ? value : "etc";
};

const sanitizeRequest = (request) => {
  const requestJson =
    typeof request.toJSON === "function" ? request.toJSON() : { ...request };
  delete requestJson.pwd;
  return requestJson;
};

const sanitizeComment = (comment) => ({
  comment: comment.comment,
});

const buildRequestPayload = (req) => {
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

  if (payload.use !== undefined) {
    payload.use = normalizeRequestUse(payload.use);
  }

  if (payload.cost !== undefined) {
    payload.cost = Number(payload.cost);
  }

  return payload;
};

exports.createRequest = asyncHandler(async (req, res) => {
  const request = await Request.create(buildRequestPayload(req));
  const populatedRequest = await Request.findById(request._id).populate(
    "teamId",
  );
  res.status(201).json(sanitizeRequest(populatedRequest));
});

exports.getRequests = asyncHandler(async (_req, res) => {
  const requests = await Request.find()
    .populate("teamId")
    .sort({ createdAt: -1 });
  res.status(200).json(requests.map(sanitizeRequest));
});

exports.getRequestById = asyncHandler(async (req, res) => {
  const request = await Request.findById(req.params.id).populate("teamId");

  if (!request) {
    return res.status(404).json({ message: "Request not found." });
  }

  if (request.pwd && request.pwd !== req.query.pw) {
    return res.status(403).json({ message: "Incorrect password." });
  }

  const comments = await Comment.find({ requestId: req.params.id })
    .sort({ createdAt: 1 });

  res.status(200).json({
    ...sanitizeRequest(request),
    comments: comments.map(sanitizeComment),
  });
});

exports.updateRequest = asyncHandler(async (req, res) => {
  const request = await Request.findByIdAndUpdate(
    req.params.id,
    buildRequestPayload(req),
    {
      new: true,
      runValidators: true,
    },
  ).populate("teamId");

  if (!request) {
    return res.status(404).json({ message: "Request not found." });
  }

  res.status(200).json(sanitizeRequest(request));
});

exports.updateRequestStatus = asyncHandler(async (req, res) => {
  const { state } = req.body;

  if (!state) {
    return res.status(400).json({ message: "state is required." });
  }

  const request = await Request.findByIdAndUpdate(
    req.params.id,
    { state },
    {
      new: true,
      runValidators: true,
    },
  ).populate("teamId");

  if (!request) {
    return res.status(404).json({ message: "Request not found." });
  }

  res.status(200).json(sanitizeRequest(request));
});

exports.deleteRequest = asyncHandler(async (req, res) => {
  const request = await Request.findByIdAndDelete(req.params.id);

  if (!request) {
    return res.status(404).json({ message: "Request not found." });
  }

  res.status(200).json({ message: "Request deleted successfully." });
});
