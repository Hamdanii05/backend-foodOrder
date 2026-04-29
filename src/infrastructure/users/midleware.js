const { body, param, validationResult } = require("express-validator");
const {User} = require("../../db/models/index.js");
const fs = require("fs");

const validateUser = [

  body("username")
    .notEmpty()
    .withMessage("Username wajib diisi")
    .isLength({ min: 3 })
    .withMessage("Username minimal 3 karakter"),

  body("email")
    .notEmpty()
    .withMessage("Email wajib diisi")
    .bail()
    .isEmail()
    .withMessage("Format email tidak valid")
    .bail()
    .custom(async (value, { req }) => {
      const existing = await User.findOne({ where: { email: value } });

      if (existing && existing.id != req.params.id) {
        throw new Error("Email sudah digunakan");
      }

      return true;
    }),

  body("password")
    .optional()
    .isLength({ min: 6 })
    .withMessage("Password minimal 6 karakter"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }

      return res.status(400).json({
        status: "error",
        errors: errors.array().map(err => ({
          field: err.path,
          message: err.msg
        }))
      });
    }

    next();
  },
];

module.exports = {validateUser};