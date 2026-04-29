const {resSukses, resError} = require("../../payload/payload.js");
const bcrypt = require("bcrypt")
const {cekEmail, cekUsername, buatUser} = require("./service.js");

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const emailAda = await cekEmail(email);
    if (emailAda) {
      return resError(res, 400, "error", "Maaf, email sudah terdaftar");
    }

    const usernameAda = await cekUsername(username);
    if (usernameAda) {
      return resError(res, 400, "error", "Maaf, username sudah dipakai");
    }

    const hashed = await bcrypt.hash(password, 13);

    const body = {username, email, password : hashed, role : "customer"};
    const result = await buatUser(body);

    return resSukses(res, 201, "success", "Register berhasil", result);

  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

module.exports = {register};

