const express = require("express");
const {
  getStudents,
  getStudent,
  addStudent,
  editStudent,
  removeStudent,
} = require("../controllers/studentController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/", authMiddleware, getStudents);
router.get("/:id", authMiddleware, getStudent);

router.post("/", authMiddleware, authorizeRole("admin"), addStudent);
router.put("/:id", authMiddleware, authorizeRole("admin"), editStudent);
router.delete("/:id", authMiddleware, authorizeRole("admin"), removeStudent);

module.exports = router;
