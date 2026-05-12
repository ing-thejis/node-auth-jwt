const { createLogger, format, transports } = require('winston');

const { combine, timestamp, colorize, printf, errors } = format;

// Custom log format for console output
const consoleFormat = printf(({ level, message, timestamp: ts, stack }) => {
  return `${ts} [${level}]: ${stack || message}`;
});

const logger = createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(
    errors({ stack: true }), // capture stack traces
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' })
  ),
  transports: [
    // ── Console ──────────────────────────────────────────────────
    new transports.Console({
      format: combine(colorize({ all: true }), consoleFormat),
    }),
    // ── Files ────────────────────────────────────────────────────
    new transports.File({
      filename: 'logs/error.log',
      level: 'error',
      format: format.json(),
    }),
    new transports.File({
      filename: 'logs/combined.log',
      format: format.json(),
    }),
  ],
});

module.exports = logger;
