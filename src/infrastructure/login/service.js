const db = require("../../db/models/index.js");
const {User} = db;

const getUser = async (username) => {
  return await User.findOne({
    where: { username }
  });
}

module.exports = {getUser}