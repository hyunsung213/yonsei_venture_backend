const countMatches = (value, regex) => (value.match(regex) || []).length;

const normalizeUploadedFileName = (name) => {
  if (!name || typeof name !== "string") {
    return name;
  }

  if (/[가-힣]/.test(name)) {
    return name;
  }

  const utf8Decoded = Buffer.from(name, "latin1").toString("utf8");
  const originalHangulCount = countMatches(name, /[가-힣]/g);
  const decodedHangulCount = countMatches(utf8Decoded, /[가-힣]/g);
  const originalMojibakeCount = countMatches(name, /[ÃÂËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞßà-ÿ]/g);
  const decodedMojibakeCount = countMatches(utf8Decoded, /[ÃÂËÌÍÎÏÐÑÒÓÔÕÖØÙÚÛÜÝÞßà-ÿ]/g);

  if (decodedHangulCount > originalHangulCount || decodedMojibakeCount < originalMojibakeCount) {
    return utf8Decoded;
  }

  return name;
};

module.exports = {
  normalizeUploadedFileName
};
