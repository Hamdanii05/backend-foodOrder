const express = require("express");
require("dotenv").config();
const multer = require("multer");
const sequelize = require("./config/koneksi.js");
const path = require("path");
const app = express();
const PORT = 4000;
process.env.TZ = "Asia/Jakarta";
const routerUser = require("./infrastructure/users/router.js");
const routerFood = require("./infrastructure/food/router.js");
const routerOrderItems = require("./infrastructure/orders_item/router.js");
const routerOrder = require("./infrastructure/orders/router.js");
const routerLogin = require("./infrastructure/login/router.js");
const routerAddress = require("./infrastructure/address/router.js");
const routerCategory = require("./infrastructure/category/router.js");
const routerPayment = require("./infrastructure/payment/router.js");
const routerRegister = require("./infrastructure/register/router.js");



const cors = require("cors");


app.use(cors({
  origin: "*", 
  methods: ["GET", "POST", "PATCH", "DELETE"],
}));

app.use(express.json());

app.get("/", async (req, res) => {
  try {
    await sequelize.authenticate();
    return res.json({ message: "Database berhasil nyambung" });
  } catch (error) {
    return res.json({ message: error.message });
  }
});

app.use("/api", express.static(path.join(__dirname, "uploads")));
app.use(express.urlencoded({ extended: true }));


app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      status: "error",
      message: err.message,
    });
  }

  if (err) {
    return res.status(400).json({
      status: "error",
      message: err.message,
    });
  }
  next();
});

app.use("/api/user", routerUser);
app.use("/api/food", routerFood);
app.use("/api/orders-items", routerOrderItems);
app.use("/api/orders", routerOrder);
app.use("/api/login", routerLogin);
app.use("/api/alamat", routerAddress);
app.use("/api/kategori", routerCategory);
app.use("/api/payment", routerPayment);
app.use("/api/register", routerRegister);


app.use((req, res) => { 
    res.status(404).json({ status: "error", message: "Maaf, halaman tidak ditemukan" }); 

});

app.listen(PORT, () => {
  console.log(`Server jalan di port ${PORT} ${new Date()}}`);
});
