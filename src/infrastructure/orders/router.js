const express = require("express");
const { validationResult } = require("express-validator");
const { validateCreateOrder, validateUpdateOrder } = require("./midlewares.js");
const {
  semuaOrders,
  orderId,
  buatOrder,
  editOrder,
  hapusOrder
} = require("./controller.js");

const {auth, isAdmin} = require("../middlewares/authentication.js")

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

router.get("/", semuaOrders); 
router.get("/find/:id", orderId); 
router.post("/create",
    auth,
    validateCreateOrder, 
    runValidation, 
    buatOrder
); 

router.patch("/update/:id",
    auth,
    isAdmin, 
    validateUpdateOrder, 
    runValidation, 
    editOrder
); 

router.delete("/delete/:id", hapusOrder); 

module.exports = router;
