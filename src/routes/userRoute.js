const express = require("express");
const { register, verifyUser, login, forgotPassword, resetPassword } = require("../controllers/userController");
const router = express.Router();


router.post("/register", register);
router.get("/verify/:token", verifyUser);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

module.exports = router;
