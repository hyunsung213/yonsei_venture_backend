const Program = require("../models/Program");
const Registration = require("../models/Registration");
const asyncHandler = require("../utils/asyncHandler");
const { parseJsonField, normalizeStringArray } = require("../utils/payload");
const { normalizeUploadedFileName } = require("../utils/fileNameEncoding");

const buildProgramPayload = (req) => {
  const payload = { ...req.body };
  const posterFile = req.files?.poster?.[0];
  const attachedFiles = req.files?.files || [];

  if (posterFile) {
    payload.poster = posterFile.objectKey;
  }

  if (attachedFiles.length > 0) {
    payload.files = attachedFiles.map((file) => ({
      url: file.objectKey,
      originalName: normalizeUploadedFileName(file.originalname),
    }));
  } else if (typeof payload.files === "string") {
    payload.files = parseJsonField(payload.files, []);
  }

  payload.hashTags = normalizeStringArray(payload.hashTags);

  if (payload.capacity !== undefined) {
    payload.capacity = Number(payload.capacity);
  }

  return payload;
};

const attachRegistrationCounts = async (programs) => {
  const ids = programs.map((program) => program._id);
  const counts = await Registration.aggregate([
    {
      $match: {
        programId: { $in: ids },
        status: "approved",
      },
    },
    {
      $group: {
        _id: "$programId",
        count: { $sum: 1 },
      },
    },
  ]);

  const countMap = counts.reduce((acc, item) => {
    acc[item._id.toString()] = item.count;
    return acc;
  }, {});

  return programs.map((program) => {
    const json = program.toJSON();
    return {
      ...json,
      registrationCount: countMap[json.id] || 0,
    };
  });
};

exports.createProgram = asyncHandler(async (req, res) => {
  const program = await Program.create(buildProgramPayload(req));
  res.status(201).json(program);
});

exports.getPrograms = asyncHandler(async (_req, res) => {
  const programs = await Program.find().sort({ createdAt: -1 });
  res.status(200).json(await attachRegistrationCounts(programs));
});

exports.getProgramById = asyncHandler(async (req, res) => {
  const program = await Program.findById(req.params.id);

  if (!program) {
    return res.status(404).json({ message: "Program not found." });
  }

  const [programWithCount] = await attachRegistrationCounts([program]);
  res.status(200).json(programWithCount);
});

exports.updateProgram = asyncHandler(async (req, res) => {
  const program = await Program.findByIdAndUpdate(
    req.params.id,
    buildProgramPayload(req),
    {
      new: true,
      runValidators: true,
    },
  );

  if (!program) {
    return res.status(404).json({ message: "Program not found." });
  }

  res.status(200).json(program);
});

exports.deleteProgram = asyncHandler(async (req, res) => {
  const program = await Program.findByIdAndDelete(req.params.id);

  if (!program) {
    return res.status(404).json({ message: "Program not found." });
  }

  res.status(200).json({ message: "Program deleted successfully." });
});
