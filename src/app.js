const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./modules/auth/auth.routes');
const userRoutes = require('./modules/users/user.routes');
const errorMiddleware = require('./middlewares/error.middleware');
const httpLogger = require('./middlewares/httpLogger.middleware');

const app = express();

// Security middlewares
app.use(helmet());
app.use(cors());
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100,
    message: { success: false, message: 'Too many requests, please try again later.' },
  })
);

// Body parser
app.use(express.json());

// HTTP request logger
app.use(httpLogger);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

// Global error handler (must be last)
app.use(errorMiddleware);

module.exports = app;
