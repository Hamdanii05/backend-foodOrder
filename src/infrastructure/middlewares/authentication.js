const {resError} = require("../../payload/payload.js");
const jwt = require("jsonwebtoken");


const auth = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    return resError(res, 404, "error", "Maaf, token tidak di temukan, silahkan login" );
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    
    next();
  } catch (error) {
    return resError(res, 401, "error", "Maaf, token tidak valid atau kadaluarsa" );
  }
};

const isAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return resError(res, 403, "error", "Akses ditolak");
  }
  next();
};

module.exports = {auth, isAdmin}