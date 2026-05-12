const { ZodError } = require('zod');
const logger = require('../utils/logger');

/**
 * Global error handling middleware.
 * Must be registered last in app.js.
 */
// eslint-disable-next-line no-unused-vars
const errorMiddleware = (err, req, res, next) => {
  // Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      success: false,
      message: err.errors.map((e) => e.message).join(', '),
    });
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  if (statusCode >= 500) {
    logger.error(err);
  }

  res.status(statusCode).json({ success: false, message });
};

module.exports = errorMiddleware;
