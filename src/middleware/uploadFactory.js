const path = require("path");
const multer = require("multer");
const { normalizeUploadedFileName } = require("../utils/fileNameEncoding");
const { uploadBufferToR2 } = require("../config/r2");

const sanitizeBaseName = (value) =>
  value
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/_+/g, "_");

const createUploadMiddleware = ({ modelName, fields }) => {
  const configuredFields = fields.map((field) => ({ ...field }));

  const fieldMap = configuredFields.reduce((acc, field) => {
    acc[field.name] = field;
    return acc;
  }, {});

  const fileFilter = (_req, file, cb) => {
    const field = fieldMap[file.fieldname];

    if (!field) {
      return cb(new Error("Unsupported file field."));
    }

    const originalName = normalizeUploadedFileName(file.originalname);
    file.originalname = originalName;
    const extension = path.extname(originalName).toLowerCase();

    if (!field.extensions.includes(extension)) {
      return cb(new Error(`Invalid file extension for ${file.fieldname}.`));
    }

    return cb(null, true);
  };

  const parseMultipart = multer({
    storage: multer.memoryStorage(),
    fileFilter,
  }).fields(
    configuredFields.map((field) => ({
      name: field.name,
      maxCount: field.maxCount,
    })),
  );

  return (req, res, next) => {
    parseMultipart(req, res, async (error) => {
      if (error) {
        return next(error);
      }

      try {
        const uploadTasks = Object.entries(req.files || {}).flatMap(([fieldName, files]) =>
          files.map(async (file) => {
            const field = fieldMap[fieldName];
            const extension = path.extname(file.originalname).toLowerCase();
            const baseName = sanitizeBaseName(path.basename(file.originalname, extension));
            const objectKey = `${field.kind}/${modelName}/${Date.now()}-${baseName}${extension}`;
            const uploaded = await uploadBufferToR2({
              key: objectKey,
              body: file.buffer,
              contentType: file.mimetype,
            });

            file.filename = path.basename(objectKey);
            file.objectKey = objectKey;
            file.storedUrl = uploaded.url;
          }),
        );

        await Promise.all(uploadTasks);
        next();
      } catch (uploadError) {
        next(uploadError);
      }
    });
  };
};

module.exports = {
  createUploadMiddleware,
};
