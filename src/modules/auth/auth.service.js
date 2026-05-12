const bcrypt = require('bcryptjs');
const { signToken } = require('../../utils/jwt');
const { findByEmail, create } = require('./auth.repository');
const logger = require('../../utils/logger');

/**
 * Register a new user
 * @param {{ email: string, password: string }} data
 */
const register = async ({ email, password }) => {
  const existing = await findByEmail(email);
  if (existing) {
    const error = new Error('Email already in use');
    error.statusCode = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  await create({ email, password: hashedPassword });

  logger.info(`User registered: ${email}`);
  return { success: true, message: 'User created' };
};

/**
 * Login a user and return a JWT
 * @param {{ email: string, password: string }} data
 */
const login = async ({ email, password }) => {
  const user = await findByEmail(email);
  if (!user) {
    logger.warn(`Login attempt with unknown email: ${email}`);
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    logger.warn(`Failed login attempt for email: ${email}`);
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  const token = signToken({ id: user._id, email: user.email });
  logger.info(`User logged in: ${email}`);
  return { token };
};

module.exports = { register, login };
