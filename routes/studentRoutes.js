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
const {
  validateStudent,
  validateStudentUpdate,
} = require("../middleware/validateStudent");
const router = express.Router();

router.get("/", authMiddleware, (req, res, next) => {
  if (Object.keys(req.query).length > 0) {
    return searchStudentList(req, res, next);
  }

  getStudents(req, res, next);
});
router.get("/search", authMiddleware, searchStudentList);
router.get("/stats", authMiddleware, authorizeRole("admin"), getStatistics);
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
  validateStudentUpdate,
  updateStudentFields,
);
router.delete("/:id", authMiddleware, authorizeRole("admin"), removeStudent);

module.exports = router;
