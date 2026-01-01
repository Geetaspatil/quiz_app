const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// Debug: check that imports are functions
console.log('register:', register);
console.log('login:', login);

router.post('/register', register);
router.post('/login', login);

module.exports = router;
