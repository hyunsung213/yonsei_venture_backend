const sanitizeUser = (user) => {
  const userJson =
    typeof user.toJSON === "function" ? user.toJSON() : { ...user };
  delete userJson.pwd;
  return userJson;
};

const sanitizeUsers = (users) => users.map(sanitizeUser);

module.exports = {
  sanitizeUser,
  sanitizeUsers,
};
