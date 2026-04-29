const { body, validationResult } = require("express-validator");

const validateAddress = [
  body("nama_penerima")
    .notEmpty().withMessage("Nama penerima wajib diisi")
    .isString().withMessage("Nama penerima harus berupa teks"),

  body("no_hp")
    .notEmpty().withMessage("No HP wajib diisi")
    .isNumeric().withMessage("No HP harus berupa angka"),

  body("alamat")
    .notEmpty().withMessage("Alamat wajib diisi")
    .isString().withMessage("Alamat harus berupa teks"),

  body("kota")
    .notEmpty().withMessage("Kota wajib diisi")
    .isString().withMessage("Kota harus berupa teks"),

  body("kode_post")
    .notEmpty().withMessage("Kode Pos wajib diisi")
    .isNumeric().withMessage("Kode Pos harus berupa angka"),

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

module.exports = { validateAddress };
