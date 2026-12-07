const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent: updateStudentService,
  deleteStudent,
  searchStudents,
  getStudentStatistics,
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
  const student = updateStudentService(req.params.id, req.body);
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

const updateStudentFields = (req, res, next) => {
  try {
    const updatedStudent = updateStudentService(req.params.id, req.body);

    if (!updatedStudent) {
      const error = new Error("Student not found.");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json({
      success: true,
      student: updatedStudent,
    });
  } catch (error) {
    next(error);
  }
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
const searchStudentList = (req, res) => {
  const students = searchStudents(req.query);

  res.status(200).json({
    success: true,
    count: students.length,
    students,
  });
};
const getStatistics = (req, res) => {
  const statistics = getStudentStatistics();

  res.status(200).json({
    success: true,
    statistics,
  });
};
module.exports = {
  getStudents,
  getStudent,
  addStudent,
  editStudent,
  removeStudent,
  searchStudentList,
  getStatistics,
  updateStudentFields,
};
