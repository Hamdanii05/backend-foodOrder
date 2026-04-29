const {resSukses, resError} = require("../../payload/payload.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {getUser} = require("./service.js");

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await getUser(username);
    if (!user) {
      return resError(res, 404, "error", "Maaf, username tidak ditemukan");
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return resError(res, 401, "error", "Maaf, Password salah");
    }

    const payload = {
      id: user.id,
      username: user.username,
      role: user.role
    };

    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: process.env.EXP }
    );
    
    return resSukses(res, 200, "success", "Login berhasil",{token : token});

  } catch (error) {
    return resError(res, 500, "error", error.message);
  }
};

module.exports = {login};

