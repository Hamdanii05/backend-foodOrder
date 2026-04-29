const express = require("express");
const router = express.Router();

const upload = require("../middlewares/upload.js");
const {validateFood} = require("./midlewares.js");

const {
    semuaFood,
    foodId,
    buatFood,
    editFood,
    hapusFood
} = require("./controller.js");


router.get("/", semuaFood);


router.get("/find/:id", foodId);

router.post(
  "/create",
  upload.single("foto"),
  validateFood,
  buatFood
);

router.patch(
  "/update/:id",
  upload.single("foto"),
  validateFood,
  editFood
);


router.delete("/delete/:id", hapusFood);

module.exports = router;