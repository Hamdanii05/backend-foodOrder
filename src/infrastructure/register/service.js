const db = require("../../db/models/index.js");
const {User} = db;

const cekEmail = async (email) => {
  return await User.findOne({
    where: { email }
  });
}

const cekUsername = async (username) => {
  return await User.findOne({
    where: { username }
  });
}

const buatUser = async (body) => {
  return await User.create(body);
}

module.exports = {cekEmail, cekUsername, buatUser}
