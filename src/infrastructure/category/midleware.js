const { body, validationResult } = require("express-validator");

const validateCategory = [
  body("nama_category")
    .notEmpty().withMessage("Nama kategori wajib diisi")
    .isString().withMessage("Nama kategori harus berupa teks"),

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

module.exports = { validateCategory };
