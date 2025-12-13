const User = require("../models/userSchema");
const bcrypt = require("bcrypt");
const { generateJWT, verifyJWT } = require("../utils/generateToken");
const {sendVerificationEmail, sendForgotPasswordEmail} = require("../utils/sendEmail");

async function register(req, res) {
  try {
    const { name, email, password, phone, address } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({
        success: false,
        message: "Please fill all the required fields",
      });

    const checkUser = await User.findOne({ email });
    if (checkUser)
      return res
        .status(400)
        .json({ success: false, message: "Email already registered" });

    if (!password || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long.",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      isVerified: false,
    });

    const token = generateJWT({ email: newUser.email }, "1d");

    await sendVerificationEmail(newUser.email, token);

    return res.status(201).json({
      success: true,
      message: "User registered successfully! Verify your email.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

async function verifyUser(req, res) {
  try {
    const { token } = req.params;

    if (!token)
      return res.status(400).json({ success: false, message: "Token missing" });

    const decoded = verifyJWT(token);
    if (!decoded)
      return res.status(400).json({ success: false, message: "Invalid token" });

    const user = await User.findOne({ email: decoded.email });
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });

    if (user.isVerified)
      return res.status(200).json({
        success: true,
        message: "Account already verified",
      });

    user.isVerified = true;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Email verified successfully!",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields",
      });

    const user = await User.findOne({ email });
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "Incorrect email or password" });

    if (!user.isVerified)
      return res.status(403).json({
        success: false,
        message: "Please verify your email before logging in.",
      });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res
        .status(400)
        .json({ success: false, message: "Incorrect email or password" });

    const token = generateJWT({ id: user._id });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
}

async function forgotPassword(req, res) {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({
        success: false,
        message: "Email not registered",
      });

    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before resetting your password.",
      });
    }

    const resetToken = generateJWT({ email: user.email }, "15m");

    await sendForgotPasswordEmail(user.email, resetToken);

    return res.status(200).json({
      success: true,
      message: "Password reset link sent to your email",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
}


async function resetPassword(req, res) {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password || password.length < 6)
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long.",
      });

    const decoded = verifyJWT(token);
    if (!decoded)
      return res.status(400).json({
        success: false,
        message: "Invalid or expired token",
      });

    const user = await User.findOne({ email: decoded.email });
    if (!user)
      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Email not verified",
      });
    }

    user.password = await bcrypt.hash(password, 12);
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successful",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
}



module.exports = {
  register,
  verifyUser,
  login,
  forgotPassword,
  resetPassword,
};
