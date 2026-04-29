const express = require("express");
const router = express.Router();

const {
    semuaPayment,
    paymentId,
    buatPayment,
    editPayment,
    hapusPayment
} = require("./controller.js");


router.get("/", semuaPayment);


router.get("/find/:id", paymentId);

router.post("/create", buatPayment);

router.patch("/update/:id",editPayment);


router.delete("/delete/:id", hapusPayment);

module.exports = router;