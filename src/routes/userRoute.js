const express = require("express");
const { register, verifyUser, login } = require("../controllers/userController");
const router = express.Router();


router.post("/register", register);
router.get("/verify/:token", verifyUser);
router.post("/login", login);


module.exports = router;
