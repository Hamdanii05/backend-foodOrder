const express = require("express");
const router = express.Router();

const {
    semuaAlamat,
    AlamatId,
    buatAlamat,
    editAlamat,
    hapusAlamat
} = require("./controller.js");

const {auth} = require("../middlewares/authentication.js")


const { validateAddress } = require("./midleware.js");

router.get("/", semuaAlamat);


router.get("/find/:id", AlamatId);

router.post("/create",auth, validateAddress, buatAlamat);

router.patch("/update/:id", auth, validateAddress, editAlamat);


router.delete("/delete/:id", hapusAlamat);

module.exports = router;