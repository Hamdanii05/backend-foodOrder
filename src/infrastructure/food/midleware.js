const { body, validationResult } = require("express-validator");
const fs = require("fs");

const validateFood = [
  body("nama_makanan")
    .notEmpty()
    .withMessage("Nama makanan wajib diisi")
    .isString()
    .withMessage("Nama makanan harus berupa teks"),

  body("harga")
    .notEmpty()
    .withMessage("Harga wajib diisi")
    .isNumeric()
    .withMessage("Harga harus berupa angka"),

  body("deskripsi")
    .notEmpty()
    .withMessage("Deskripsi wajib diisi")
    .isString()
    .withMessage("Deskripsi harus berupa teks"),

  body("category_id")
    .notEmpty()
    .withMessage("Kategori wajib diisi")
    .isNumeric()
    .withMessage("Kategori harus berupa angka"),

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

module.exports = { validateFood };
