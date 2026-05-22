const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { register, login, getMe, forgotPassword, resetPassword, updateProfile } = require('../controllers/authController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

router.post('/register', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').isIn(['judge', 'lawyer', 'police']).withMessage('Valid role is required'),
], validate, register);

router.post('/login', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
], validate, login);

router.get('/me', auth, getMe);
router.post('/forgot-password', [body('email').isEmail()], validate, forgotPassword);
router.post('/reset-password/:token', [body('password').isLength({ min: 6 })], validate, resetPassword);
router.put('/profile', auth, updateProfile);

module.exports = router;
