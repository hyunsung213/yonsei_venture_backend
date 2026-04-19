const Comment = require("../models/Comment");
const asyncHandler = require("../utils/asyncHandler");

const buildCommentPayload = (body) => {
  const payload = { ...body };

  if (payload.requestId === "") {
    delete payload.requestId;
  }

  if (payload.qaId === "") {
    delete payload.qaId;
  }

  return payload;
};

exports.createComment = asyncHandler(async (req, res) => {
  const payload = buildCommentPayload(req.body);
  const hasRequestId = Boolean(payload.requestId);
  const hasQaId = Boolean(payload.qaId);
  if (hasRequestId === hasQaId) {
    return res
      .status(400)
      .json({ message: "Exactly one of requestId or qaId is required." });
  }

  const comment = await Comment.create(payload);
  const populatedComment = await Comment.findById(comment._id)
    .populate("userId requestId qaId")
    .sort({ createdAt: 1 });
  res.status(201).json(populatedComment);
});

exports.getComments = asyncHandler(async (_req, res) => {
  const comments = await Comment.find()
    .populate("userId requestId qaId")
    .sort({ createdAt: -1 });
  res.status(200).json(comments);
});

exports.getCommentById = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id).populate(
    "userId requestId qaId",
  );

  if (!comment) {
    return res.status(404).json({ message: "Comment not found." });
  }

  res.status(200).json(comment);
});

exports.updateComment = asyncHandler(async (req, res) => {
  const payload = buildCommentPayload(req.body);
  const hasRequestId = Boolean(payload.requestId);
  const hasQaId = Boolean(payload.qaId);

  if (hasRequestId && hasQaId) {
    return res
      .status(400)
      .json({ message: "Exactly one of requestId or qaId is required." });
  }

  const comment = await Comment.findByIdAndUpdate(req.params.id, payload, {
    new: true,
    runValidators: true,
  }).populate("userId requestId qaId");

  if (!comment) {
    return res.status(404).json({ message: "Comment not found." });
  }

  res.status(200).json(comment);
});

exports.deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findByIdAndDelete(req.params.id);

  if (!comment) {
    return res.status(404).json({ message: "Comment not found." });
  }

  res.status(200).json({ message: "Comment deleted successfully." });
});
