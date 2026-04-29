const { body, validationResult } = require("express-validator");
const fs = require("fs");

const validateFood = [
  body("nama_makanan")
    .notEmpty()
    .withMessage("Nama makanan wajib diisi")
    .isLength({ min: 3 })
    .withMessage("Nama makanan minimal 3 karakter"),

  body("harga")
    .notEmpty()
    .withMessage("Harga wajib diisi")
    .bail()
    .isNumeric()
    .withMessage("Harga harus berupa angka")
    .bail()
    .custom((value) => {
      if (value <= 0) {
        throw new Error("Harga harus lebih dari 0");
      }
      return true;
    }),

  body("deskripsi")
    .notEmpty()
    .withMessage("Deskripsi wajib diisi")
    .isLength({ min: 5 })
    .withMessage("Deskripsi minimal 5 karakter"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }

      return res.status(400).json({
        status: "error",
        errors: errors.array().map((err) => ({
          field: err.path,
          message: err.msg
        }))
      });
    }

    next();
  }
];

module.exports = {validateFood};