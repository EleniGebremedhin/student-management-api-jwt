const students = require("../data/students");

const getAllStudents = () => {
  return students;
};

const getStudentById = (id) => {
  return students.find((student) => student.id === Number(id));
};

const createStudent = (studentData) => {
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

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
