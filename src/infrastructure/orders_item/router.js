const express = require("express");
const { validationResult } = require("express-validator");
const {
  validateCreateOrderItem,
} = require("./midlewares.js");

const {
  semuaOrderItems,
  orderItemId,
  buatOrderItem,
  editOrderItem,
  hapusOrderItem
} = require("./controller.js");

const router = express.Router();

const runValidation = (req, res, next) => {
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
};


router.get("/", semuaOrderItems);
router.get("/find/:id", orderItemId);

router.post("/create", 
  validateCreateOrderItem, 
  runValidation, 
  buatOrderItem
);

router.patch("/update/:id", 
  validateCreateOrderItem, 
  runValidation, 
  editOrderItem
);

router.delete("/delete/:id", hapusOrderItem);

module.exports = router;
