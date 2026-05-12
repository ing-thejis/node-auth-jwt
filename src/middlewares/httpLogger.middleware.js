const logger = require('../utils/logger');

/**
 * HTTP request logger middleware.
 * Logs method, URL, status code, and response time.
 */
const httpLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const ms = Date.now() - start;
    const level = res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'http';

    logger.log(level, `${req.method} ${req.originalUrl} ${res.statusCode} - ${ms}ms`, {
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration: ms,
      ip: req.ip,
    });
  });

  next();
};

module.exports = httpLogger;
