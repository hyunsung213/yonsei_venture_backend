const Team = require("../models/Team");
const asyncHandler = require("../utils/asyncHandler");

exports.createTeam = asyncHandler(async (req, res) => {
  const team = await Team.create(req.body);
  const populatedTeam = await Team.findById(team._id).populate("userId");
  res.status(201).json(populatedTeam);
});

exports.getTeams = asyncHandler(async (_req, res) => {
  const teams = await Team.find().populate("userId").sort({ createdAt: -1 });
  res.status(200).json(teams);
});

exports.getTeamById = asyncHandler(async (req, res) => {
  const team = await Team.findById(req.params.id).populate("userId");

  if (!team) {
    return res.status(404).json({ message: "Team not found." });
  }

  res.status(200).json(team);
});

exports.getTeamsByUserId = asyncHandler(async (req, res) => {
  const teams = await Team.find({
    userId: req.params.userId,
  })
    .populate("userId")
    .sort({ createdAt: -1 });
  res.status(200).json(teams);
});

exports.updateTeam = asyncHandler(async (req, res) => {
  const team = await Team.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate("userId");

  if (!team) {
    return res.status(404).json({ message: "Team not found." });
  }

  res.status(200).json(team);
});

exports.deleteTeam = asyncHandler(async (req, res) => {
  const team = await Team.findByIdAndDelete(req.params.id);

  if (!team) {
    return res.status(404).json({ message: "Team not found." });
  }

  res.status(200).json({ message: "Team deleted successfully." });
});
