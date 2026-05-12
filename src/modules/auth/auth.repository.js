const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const User = mongoose.model('User', userSchema);

/**
 * Find a user by email
 * @param {string} email
 */
const findByEmail = (email) => User.findOne({ email });

/**
 * Find a user by id
 * @param {string} id
 */
const findById = (id) => User.findById(id).select('-password');

/**
 * Create a new user
 * @param {{ email: string, password: string }} data
 */
const create = (data) => User.create(data);

module.exports = { findByEmail, findById, create };
