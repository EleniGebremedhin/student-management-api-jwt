const authorizeRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      const error = new Error("Access denied. You do not have permission.");
      error.statusCode = 403;
      return next(error);
    }

    next();
  };
};

module.exports = authorizeRole;
