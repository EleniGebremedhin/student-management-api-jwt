const validateStudent = (req, res, next) => {
  const { name, email, age, course, gpa, status } = req.body;

  if (
    !name ||
    !email ||
    age === undefined ||
    !course ||
    gpa === undefined ||
    !status
  ) {
    const error = new Error("All student fields are required.");
    error.statusCode = 400;
    return next(error);
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    const error = new Error("Please provide a valid email address.");
    error.statusCode = 400;
    return next(error);
  }

  if (!Number.isInteger(age) || age <= 0) {
    const error = new Error("Age must be a positive integer.");
    error.statusCode = 400;
    return next(error);
  }

  if (typeof gpa !== "number" || gpa < 0 || gpa > 4) {
    const error = new Error("GPA must be a number between 0 and 4.");
    error.statusCode = 400;
    return next(error);
  }

  if (!["active", "inactive"].includes(status)) {
    const error = new Error("Status must be active or inactive.");
    error.statusCode = 400;
    return next(error);
  }

  next();
};
const validateStudentUpdate = (req, res, next) => {
  const { name, email, age, course, gpa, status } = req.body;

  if (Object.keys(req.body).length === 0) {
    const error = new Error("Please provide at least one field to update.");
    error.statusCode = 400;
    return next(error);
  }

  if (name !== undefined && !name.trim()) {
    const error = new Error("Name cannot be empty.");
    error.statusCode = 400;
    return next(error);
  }

  if (email !== undefined && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    const error = new Error("Please provide a valid email address.");
    error.statusCode = 400;
    return next(error);
  }

  if (age !== undefined && (!Number.isInteger(age) || age <= 0)) {
    const error = new Error("Age must be a positive integer.");
    error.statusCode = 400;
    return next(error);
  }

  if (course !== undefined && !course.trim()) {
    const error = new Error("Course cannot be empty.");
    error.statusCode = 400;
    return next(error);
  }

  if (gpa !== undefined && (typeof gpa !== "number" || gpa < 0 || gpa > 4)) {
    const error = new Error("GPA must be a number between 0 and 4.");
    error.statusCode = 400;
    return next(error);
  }

  if (status !== undefined && !["active", "inactive"].includes(status)) {
    const error = new Error("Status must be active or inactive.");
    error.statusCode = 400;
    return next(error);
  }

  next();
};

module.exports = { validateStudent, validateStudentUpdate };
