const { body, validationResult } = require("express-validator");

const validateLogin = [
  body("username")
    .notEmpty().withMessage("Username wajib diisi")
    .isString().withMessage("Username harus berupa teks"),

  body("password")
    .notEmpty().withMessage("Password wajib diisi")
    .isString().withMessage("Password harus berupa teks"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: "error",
        message: "Validasi gagal",
        errors: errors.array().map(err => ({
          field: err.path,
          message: err.msg
        }))
      });
    }
    next();
  }
];

module.exports = { validateLogin };
