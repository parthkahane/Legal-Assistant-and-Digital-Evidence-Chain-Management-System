const express = require('express');
const router = express.Router();
const { getJudgments, createJudgment, getJudgment, deleteJudgment } = require('../controllers/judgmentController');
const auth = require('../middleware/auth');
const roleAuth = require('../middleware/roleAuth');
const upload = require('../middleware/upload');

router.get('/', auth, getJudgments);
router.get('/:id', auth, getJudgment);
router.post('/', auth, roleAuth('judge'), upload.single('file'), createJudgment);
router.delete('/:id', auth, roleAuth('judge'), deleteJudgment);

module.exports = router;
