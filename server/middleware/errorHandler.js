/**
 * DESIGN PATTERN: Chain of Responsibility (Express Middleware)
 * Centralizes error handling across all routes. When any route or upstream
 * middleware passes an error via next(err), it travels down the middleware
 * chain and is caught here to return a consistent JSON error response.
 */
const errorHandler = (err, req, res, next) => {
  console.error(`[Error] ${req.method} ${req.originalUrl}:`, err.message);

  // Handle Sequelize validation errors
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      status: 'error',
      message: err.errors.map((e) => e.message).join(', '),
    });
  }

  // Handle invalid JWT errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    return res.status(401).json({
      status: 'error',
      message: 'Invalid or expired authentication token.',
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: 'error',
    message: err.message || 'Internal Server Error',
  });
};

module.exports = errorHandler;
