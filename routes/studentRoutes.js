const express = require("express");
const {
  getStudents,
  getStudent,
  addStudent,
  editStudent,
  removeStudent,
  searchStudentList,
  getStatistics,
  updateStudentFields,
} = require("../controllers/studentController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRole = require("../middleware/roleMiddleware");
const validateStudent = require("../middleware/validateStudent");

const router = express.Router();

router.get("/", authMiddleware, getStudents);
router.get("/search", authMiddleware, searchStudentList);
router.get(
  "/statistics",
  authMiddleware,
  authorizeRole("admin"),
  getStatistics,
);
router.get("/:id", authMiddleware, getStudent);

router.post(
  "/",
  authMiddleware,
  authorizeRole("admin"),
  validateStudent,
  addStudent,
);

router.put(
  "/:id",
  authMiddleware,
  authorizeRole("admin"),
  validateStudent,
  editStudent,
);
router.patch(
  "/:id",
  authMiddleware,
  authorizeRole("admin"),
  updateStudentFields,
);
router.delete("/:id", authMiddleware, authorizeRole("admin"), removeStudent);

module.exports = router;
