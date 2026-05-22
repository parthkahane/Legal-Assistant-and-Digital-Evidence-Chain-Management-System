const express = require('express');
const router = express.Router();
const { getFIRs, getFIR, createFIR, updateFIR, uploadFIRAttachment, getFIRStats, deleteFIR } = require('../controllers/firController');
const auth = require('../middleware/auth');
const roleAuth = require('../middleware/roleAuth');
const upload = require('../middleware/upload');

router.get('/', auth, getFIRs);
router.get('/stats/overview', auth, getFIRStats);
router.get('/:id', auth, getFIR);
router.post('/', auth, roleAuth('police'), createFIR);
router.put('/:id', auth, roleAuth('police'), updateFIR);
router.post('/:id/attachments', auth, roleAuth('police'), upload.single('file'), uploadFIRAttachment);
router.delete('/:id', auth, roleAuth('police'), deleteFIR);

module.exports = router;
