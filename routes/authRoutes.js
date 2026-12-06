const express = require("express");
const { register, login } = require("../controllers/authController");
const { validateRegistration } = require("../middleware/validateAuth");
const authMiddleware = require("../middleware/authMiddleware");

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

module.exports = router;
