const express = require("express");
const { register, login, getMe } = require("../controllers/authController");
const {
  validateRegistration,
  validateLogin,
} = require("../middleware/validateAuth");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/register", validateRegistration, register);
router.post("/login", validateLogin, login);
router.get("/me", authMiddleware, getMe);
router.get("/admin", authMiddleware, authorizeRole("admin"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome, Admin!",
  });
});
router.post("/logout", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
});

module.exports = router;
