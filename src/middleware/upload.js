const fs = require("fs");
const path = require("path");
const multer = require("multer");
const { normalizeUploadedFileName } = require("../utils/fileNameEncoding");

const posterDirectory = path.join(process.cwd(), "upload", "image", "poster");
const newsDirectory = path.join(process.cwd(), "upload", "image", "news");
const placeDirectory = path.join(process.cwd(), "upload", "image", "place");
const noticeFileDirectory = path.join(
  process.cwd(),
  "upload",
  "file",
  "notice",
);
const requestFileDirectory = path.join(
  process.cwd(),
  "upload",
  "file",
  "request",
);
const programFileDirectory = path.join(
  process.cwd(),
  "upload",
  "file",
  "program",
);

fs.mkdirSync(posterDirectory, { recursive: true });
fs.mkdirSync(noticeFileDirectory, { recursive: true });
fs.mkdirSync(requestFileDirectory, { recursive: true });
fs.mkdirSync(programFileDirectory, { recursive: true });
fs.mkdirSync(newsDirectory, { recursive: true });
fs.mkdirSync(placeDirectory, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === "poster") {
      return cb(null, posterDirectory);
    }

    if (file.fieldname === "files") {
      return cb(null, programFileDirectory);
    }

    return cb(new Error("Unsupported file field."));
  },
  filename: (req, file, cb) => {
    const normalizedOriginalName = normalizeUploadedFileName(file.originalname);
    file.originalname = normalizedOriginalName;

    const extension = path.extname(normalizedOriginalName).toLowerCase();
    const baseName = path
      .basename(normalizedOriginalName, extension)
      .replace(/[^a-zA-Z0-9-_]/g, "_");

    cb(null, `${Date.now()}-${baseName}${extension}`);
  },
});

const fileFilter = (req, file, cb) => {
  const normalizedOriginalName = normalizeUploadedFileName(file.originalname);
  file.originalname = normalizedOriginalName;

  const extension = path.extname(normalizedOriginalName).toLowerCase();

  if (file.fieldname === "poster" || file.fieldname === "poster_url") {
    const allowedImageExtensions = [".png", ".jpg", ".jpeg"];
    if (!allowedImageExtensions.includes(extension)) {
      return cb(new Error("Poster must be a png, jpg, or jpeg file."));
    }
  }

  if (file.fieldname === "files" || file.fieldname === "file") {
    const allowedFileExtensions = [".hwp", ".hwpx", ".pdf"];
    if (!allowedFileExtensions.includes(extension)) {
      return cb(new Error("Attachment must be an hwp, hwpx, or pdf file."));
    }
  }

  cb(null, true);
};

const uploadProgramFiles = multer({
  storage,
  fileFilter,
}).fields([
  { name: "poster", maxCount: 1 },
  { name: "poster_url", maxCount: 1 },
  { name: "files", maxCount: 10 },
  { name: "file", maxCount: 10 },
]);

module.exports = {
  uploadProgramFiles,
};
