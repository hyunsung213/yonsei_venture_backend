const crypto = require("crypto");

const hashPassword = (plainText) => {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(plainText, salt, 64).toString("hex");
  return `${salt}:${hash}`;
};

const comparePassword = (plainText, hashedValue) => {
  if (!hashedValue || !hashedValue.includes(":")) {
    return false;
  }

  const [salt, storedHash] = hashedValue.split(":");
  const computedHash = crypto.scryptSync(plainText, salt, 64);
  const storedHashBuffer = Buffer.from(storedHash, "hex");

  if (computedHash.length !== storedHashBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(computedHash, storedHashBuffer);
};

module.exports = {
  hashPassword,
  comparePassword,
};
