const { Router } = require('express');
const authMiddleware = require('../../middlewares/auth.middleware');
const { getProfile } = require('./user.controller');

const router = Router();

// GET /api/users/profile  — protected
router.get('/profile', authMiddleware, getProfile);

module.exports = router;
