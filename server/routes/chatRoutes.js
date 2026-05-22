const express = require('express');
const router = express.Router();
const { sendMessage } = require('../controllers/chatController');
const auth = require('../middleware/auth');

router.post('/', auth, sendMessage);

module.exports = router;
