const express = require("express");
const router = express.Router();

const {
    semuaUser,
    userId,
    buatUser,
    editUser,
    hapusUser
} = require("./controller.js");
const {validateUser} = require("./midleware.js")


router.get("/", semuaUser);


router.get("/find/:id", userId);


router.post("/create",validateUser, buatUser);


router.patch("/update/:id",validateUser, editUser);


router.delete("/delete/:id", hapusUser);

module.exports = router;