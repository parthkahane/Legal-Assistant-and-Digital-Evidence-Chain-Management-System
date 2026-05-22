const express = require('express');
const router = express.Router();
const { getHearings, getCalendarHearings, createHearing, updateHearing, deleteHearing, getTodayHearings } = require('../controllers/hearingController');
const auth = require('../middleware/auth');
const roleAuth = require('../middleware/roleAuth');

router.get('/', auth, getHearings);
router.get('/calendar', auth, getCalendarHearings);
router.get('/stats/today', auth, getTodayHearings);
router.post('/', auth, roleAuth('judge'), createHearing);
router.put('/:id', auth, roleAuth('judge'), updateHearing);
router.delete('/:id', auth, roleAuth('judge'), deleteHearing);

module.exports = router;
