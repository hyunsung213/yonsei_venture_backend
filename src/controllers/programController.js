const Program = require("../models/Program");
const Registration = require("../models/Registration");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const { parseJsonField, normalizeStringArray } = require("../utils/payload");
const { normalizeUploadedFileName } = require("../utils/fileNameEncoding");
const { verifyJwt } = require("../utils/jwt");

const buildUserSummary = (user) => ({
  userId: user.id,
  name: user.name,
  phone: user.phone,
  studentId: user.studentId || "",
});

const getViewer = async (req) => {
  const authHeader = req.headers.authorization || "";

  if (!authHeader) {
    return null;
  }

  if (!authHeader.startsWith("Bearer ")) {
    return null;
  }

  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not configured.");
  }

  const token = authHeader.slice(7);
  if (!token) {
    return null;
  }

  const payload = verifyJwt(token, process.env.JWT_SECRET);
  const user = await User.findById(payload.userId);

  if (!user) {
    throw new Error("User not found.");
  }

  return user;
};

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

const attachAdminRegistrationDetails = async (programs) => {
  const ids = programs.map((program) => program._id);
  const registrations = await Registration.find({
    programId: { $in: ids },
  })
    .populate({ path: "userId", select: "name phone studentId" })
    .sort({ createdAt: 1 });

  const registrationMap = registrations.reduce((acc, registration) => {
    const programId = registration.programId.toString();
    if (!acc[programId]) {
      acc[programId] = [];
    }

    if (registration.userId) {
      acc[programId].push({
        registrationId: registration.id,
        status: registration.status,
        userId: buildUserSummary(registration.userId),
      });
    }

    return acc;
  }, {});

  return programs.map((program) => {
    const json = program.toJSON();
    return {
      ...json,
      registrations: registrationMap[json.id] || [],
    };
  });
};

const attachProgramResponses = async (programs, req) => {
  const basePrograms = await attachRegistrationCounts(programs);
  let viewer = null;

  try {
    viewer = await getViewer(req);
  } catch (error) {
    if ((req.headers.authorization || "").startsWith("Bearer ")) {
      throw error;
    }
  }

  if (viewer?.type === "super") {
    const detailedPrograms = await attachAdminRegistrationDetails(programs);
    const countMap = new Map(basePrograms.map((program) => [program.id, program.registrationCount]));

    return detailedPrograms.map((program) => ({
      ...program,
      registrationCount: countMap.get(program.id) || 0,
    }));
  }

  return basePrograms;
};

exports.createProgram = asyncHandler(async (req, res) => {
  const program = await Program.create(buildProgramPayload(req));
  res.status(201).json(program);
});

exports.getPrograms = asyncHandler(async (req, res) => {
  const programs = await Program.find().sort({ createdAt: -1 });
  res.status(200).json(await attachProgramResponses(programs, req));
});

exports.getProgramById = asyncHandler(async (req, res) => {
  const program = await Program.findById(req.params.id);

  if (!program) {
    return res.status(404).json({ message: "Program not found." });
  }

  const [programWithCount] = await attachProgramResponses([program], req);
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
