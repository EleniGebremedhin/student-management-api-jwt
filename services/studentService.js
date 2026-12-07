const students = require("../data/students");

const getAllStudents = () => {
  return students;
};

const getStudentById = (id) => {
  return students.find((student) => student.id === Number(id));
};

const createStudent = (studentData) => {
  const existingStudent = students.find(
    (student) =>
      student.email.toLowerCase() === studentData.email.toLowerCase(),
  );

  if (existingStudent) {
    const error = new Error("A student with this email already exists.");
    error.statusCode = 409;
    throw error;
  }

  const newStudent = {
    id: students.length === 0 ? 1 : students[students.length - 1].id + 1,
    ...studentData,
  };

  students.push(newStudent);

  return newStudent;
};

const updateStudent = (id, studentData) => {
  const student = getStudentById(id);

  if (!student) {
    return null;
  }

  if (studentData.email) {
    const existingStudent = students.find(
      (item) =>
        item.email.toLowerCase() === studentData.email.toLowerCase() &&
        item.id !== student.id,
    );

    if (existingStudent) {
      const error = new Error("A student with this email already exists.");
      error.statusCode = 409;
      throw error;
    }
  }

  Object.assign(student, studentData);

  return student;
};

const deleteStudent = (id) => {
  const index = students.findIndex((student) => student.id === Number(id));

  if (index === -1) {
    return null;
  }

  return students.splice(index, 1)[0];
};
const searchStudents = (filters) => {
  let result = students;

  if (filters.name) {
    result = result.filter((student) =>
      student.name.toLowerCase().includes(filters.name.toLowerCase()),
    );
  }

  if (filters.course) {
    result = result.filter((student) =>
      student.course.toLowerCase().includes(filters.course.toLowerCase()),
    );
  }

  if (filters.status) {
    result = result.filter(
      (student) =>
        student.status.toLowerCase() === filters.status.toLowerCase(),
    );
  }

  return result;
};
const getStudentStatistics = () => {
  const totalStudents = students.length;

  const activeStudents = students.filter(
    (student) => student.status === "active",
  ).length;

  const inactiveStudents = students.filter(
    (student) => student.status === "inactive",
  ).length;

  const averageGPA =
    totalStudents === 0
      ? 0
      : students.reduce((total, student) => total + student.gpa, 0) /
        totalStudents;

  return {
    totalStudents,
    activeStudents,
    inactiveStudents,
    averageGPA: Number(averageGPA.toFixed(2)),
  };
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  searchStudents,
  getStudentStatistics,
};
