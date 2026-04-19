const Registration = require("../models/Registration");
const Program = require("../models/Program");
const asyncHandler = require("../utils/asyncHandler");

const populateRegistration = (query) => query.populate("programId").populate("userId");

exports.createRegistration = asyncHandler(async (req, res) => {
  const userId = req.user?.id || req.body.userId;
  const { programId } = req.body;

  if (!programId) {
    return res.status(400).json({ message: "programId is required." });
  }

  if (!userId) {
    return res.status(401).json({ message: "Authentication required." });
  }

  const program = await Program.findById(programId);

  if (!program) {
    return res.status(404).json({ message: "Program not found." });
  }

  const count = await Registration.countDocuments({
    programId,
    status: "pending" || "approved",
  });

  if (count >= program.capacity) {
    return res.status(400).json({ message: "Program capacity has been reached." });
  }

  const registration = await Registration.create({
    programId,
    userId,
    status: "pending",
  });

  const populatedRegistration = await populateRegistration(Registration.findById(registration._id));
  res.status(201).json(populatedRegistration);
});

exports.getRegistrations = asyncHandler(async (_req, res) => {
  const registrations = await populateRegistration(
    Registration.find().sort({ createdAt: -1 }),
  );

  res.status(200).json(registrations);
});

exports.getRegistrationById = asyncHandler(async (req, res) => {
  const registration = await populateRegistration(Registration.findById(req.params.id));

  if (!registration) {
    return res.status(404).json({ message: "Registration not found." });
  }

  res.status(200).json(registration);
});

exports.updateRegistration = asyncHandler(async (req, res) => {
  const registration = await populateRegistration(
    Registration.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true },
    ),
  );

  if (!registration) {
    return res.status(404).json({ message: "Registration not found." });
  }

  res.status(200).json(registration);
});

exports.deleteRegistration = asyncHandler(async (req, res) => {
  const registration = await Registration.findByIdAndDelete(req.params.id);

  if (!registration) {
    return res.status(404).json({ message: "Registration not found." });
  }

  res.status(200).json({ message: "Registration deleted successfully." });
});
