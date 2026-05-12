const { Router } = require('express');
const { registerController, loginController } = require('./auth.controller');

const router = Router();

// POST /api/auth/register
router.post('/register', registerController);

// POST /api/auth/login
router.post('/login', loginController);

module.exports = router;
