/**
 * Centralized error handling middleware.
 * Any error passed via next(err) or thrown in an async route lands here.
 */
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${req.method} ${req.originalUrl} -> ${err.message}`);

  const statusCode = err.statusCode && Number.isInteger(err.statusCode) ? err.statusCode : 500;

  res.status(statusCode).json({
    success: false,
    message: err.expose ? err.message : 'Something went wrong on our end. Please try again later.'
  });
};

/**
 * 404 handler for unmatched API routes.
 */
const notFoundHandler = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
};

module.exports = { errorHandler, notFoundHandler };
