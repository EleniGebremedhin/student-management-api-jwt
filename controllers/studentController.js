const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../services/studentService");

const getStudents = (req, res) => {
  res.status(200).json({
    success: true,
    students: getAllStudents(),
  });
};

const getStudent = (req, res, next) => {
  const student = getStudentById(req.params.id);

  if (!student) {
    const error = new Error("Student not found");
    error.statusCode = 404;
    return next(error);
  }

  res.status(200).json({
    success: true,
    student,
  });
};

const addStudent = (req, res) => {
  const student = createStudent(req.body);

  res.status(201).json({
    success: true,
    message: "Student created successfully",
    student,
  });
};

const editStudent = (req, res, next) => {
  const student = updateStudent(req.params.id, req.body);

  if (!student) {
    const error = new Error("Student not found");
    error.statusCode = 404;
    return next(error);
  }

  res.status(200).json({
    success: true,
    message: "Student updated successfully",
    student,
  });
};

const removeStudent = (req, res, next) => {
  const student = deleteStudent(req.params.id);

  if (!student) {
    const error = new Error("Student not found");
    error.statusCode = 404;
    return next(error);
  }

  res.status(200).json({
    success: true,
    message: "Student deleted successfully",
    student,
  });
};

module.exports = {
  getStudents,
  getStudent,
  addStudent,
  editStudent,
  removeStudent,
};
