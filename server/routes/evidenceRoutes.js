const express = require('express');
const router = express.Router();
const { getEvidence, uploadEvidence, verifyEvidence, deleteEvidence, getEvidenceStats, verifyEvidencePassword } = require('../controllers/evidenceController');
const auth = require('../middleware/auth');
const roleAuth = require('../middleware/roleAuth');
const upload = require('../middleware/upload');

router.get('/', auth, getEvidence);
router.get('/stats/overview', auth, getEvidenceStats);
router.post('/', auth, upload.single('file'), uploadEvidence);
router.put('/:id/verify', auth, roleAuth('judge'), verifyEvidence);
router.post('/:id/verify-password', auth, verifyEvidencePassword);
router.delete('/:id', auth, deleteEvidence);

module.exports = router;
