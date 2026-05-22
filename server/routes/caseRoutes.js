const express = require('express');
const router = express.Router();
const { getCases, getCase, createCase, updateCase, approveCase, uploadDocument, getCaseStats, deleteCase } = require('../controllers/caseController');
const auth = require('../middleware/auth');
const roleAuth = require('../middleware/roleAuth');
const upload = require('../middleware/upload');

router.get('/', auth, getCases);
router.get('/stats/overview', auth, getCaseStats);
router.get('/:id', auth, getCase);
router.post('/', auth, roleAuth('lawyer'), createCase);
router.put('/:id', auth, updateCase);
router.put('/:id/approve', auth, roleAuth('judge'), approveCase);
router.post('/:id/documents', auth, upload.single('file'), uploadDocument);
router.delete('/:id', auth, roleAuth('judge'), deleteCase);

module.exports = router;
