const express = require('express');
const router = express.Router();
const { getUsers, getUser, getDashboardStats } = require('../controllers/userController');
const auth = require('../middleware/auth');

router.get('/', auth, getUsers);
router.get('/stats/dashboard', auth, getDashboardStats);
router.get('/:id', auth, getUser);

module.exports = router;
