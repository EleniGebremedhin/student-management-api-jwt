const express = require("express");
const { register, login } = require("../controllers/authController");
const { validateRegistration } = require("../middleware/validateAuth");
const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/register", validateRegistration, register);
router.post("/login", login);
router.get("/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "User profile retrieved successfully",
    user: req.user,
  });
});
router.get("/admin", authMiddleware, authorizeRole("admin"), (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome, Admin!",
  });
});

module.exports = router;
