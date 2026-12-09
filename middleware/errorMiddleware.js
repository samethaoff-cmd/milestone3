const notFound = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
};

const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors).map((item) => item.message).join(", ");
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid value supplied";
  } else if (err.code === 11000) {
    statusCode = 400;
    message = "Duplicate value";
  }

  res.status(statusCode).json({
    success: false,
    message
  });
};

module.exports = { notFound, errorHandler };
