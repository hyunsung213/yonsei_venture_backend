const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");

const getRequiredEnv = (key) => {
  const value = process.env[key];

  if (!value) {
    throw new Error(`${key} is not configured.`);
  }

  return value;
};

const getR2Client = () =>
  new S3Client({
    region: "auto",
    endpoint: `https://${getRequiredEnv("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: getRequiredEnv("R2_ACCESS_KEY_ID"),
      secretAccessKey: getRequiredEnv("R2_SECRET_ACCESS_KEY"),
    },
  });

const getPublicAssetUrl = (objectKey) => {
  const baseUrl = getRequiredEnv("R2_PUBLIC_BASE_URL").replace(/\/+$/, "");
  return `${baseUrl}/${objectKey}`;
};

const uploadBufferToR2 = async ({ key, body, contentType }) => {
  const client = getR2Client();

  await client.send(
    new PutObjectCommand({
      Bucket: getRequiredEnv("R2_BUCKET_NAME"),
      Key: key,
      Body: body,
      ContentType: contentType,
    }),
  );

  return {
    key,
    url: getPublicAssetUrl(key),
  };
};

module.exports = {
  uploadBufferToR2,
  getPublicAssetUrl,
};
