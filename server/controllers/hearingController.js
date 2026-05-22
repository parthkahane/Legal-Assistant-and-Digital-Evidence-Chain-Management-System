const Hearing = require('../models/Hearing');
const Case = require('../models/Case');
const Notification = require('../models/Notification');
const ApiResponse = require('../utils/apiResponse');

exports.getHearings = async (req, res, next) => {
  try {
    const { status, date, caseId, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (caseId) query.caseId = caseId;
    if (req.user.role === 'judge') query.judge = req.user._id;

    const total = await Hearing.countDocuments(query);
    const hearings = await Hearing.find(query)
      .populate('caseId', 'caseNumber title')
      .populate('judge', 'name')
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ date: 1 });

    return ApiResponse.paginated(res, hearings, page, limit, total);
  } catch (error) { next(error); }
};

exports.getCalendarHearings = async (req, res, next) => {
  try {
    const query = {};
    if (req.user.role === 'judge') query.judge = req.user._id;
    const hearings = await Hearing.find(query)
      .populate('caseId', 'caseNumber title').sort({ date: 1 });

    const events = hearings.map((h) => ({
      id: h._id, title: h.title, start: h.date, end: h.date,
      caseNumber: h.caseId?.caseNumber || '', courtRoom: h.courtRoom,
      status: h.status,
      color: h.status === 'completed' ? '#10b981' : h.status === 'postponed' ? '#f59e0b' : '#6366f1',
    }));
    return ApiResponse.success(res, events);
  } catch (error) { next(error); }
};

exports.createHearing = async (req, res, next) => {
  try {
    const hearing = await Hearing.create({ ...req.body, judge: req.user._id });
    if (req.body.caseId) {
      const c = await Case.findById(req.body.caseId);
      if (c) {
        c.nextHearingDate = hearing.date;
        c.status = 'hearing';
        c.timeline.push({ action: 'Hearing Scheduled', description: `Hearing on ${new Date(hearing.date).toLocaleDateString()}`, performedBy: req.user._id });
        await c.save();
        if (c.filedBy) {
          await Notification.create({ user: c.filedBy, title: 'Hearing Scheduled', message: `Hearing for ${c.caseNumber} on ${new Date(hearing.date).toLocaleDateString()}`, type: 'hearing' });
        }
      }
    }
    return ApiResponse.created(res, hearing, 'Hearing scheduled');
  } catch (error) { next(error); }
};

exports.updateHearing = async (req, res, next) => {
  try {
    const hearing = await Hearing.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!hearing) return ApiResponse.error(res, 'Hearing not found', 404);
    return ApiResponse.success(res, hearing, 'Hearing updated');
  } catch (error) { next(error); }
};

exports.deleteHearing = async (req, res, next) => {
  try {
    await Hearing.findByIdAndDelete(req.params.id);
    return ApiResponse.success(res, null, 'Hearing deleted');
  } catch (error) { next(error); }
};

exports.getTodayHearings = async (req, res, next) => {
  try {
    const today = new Date(); today.setHours(0,0,0,0);
    const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
    const query = { date: { $gte: today, $lt: tomorrow } };
    if (req.user.role === 'judge') query.judge = req.user._id;
    const count = await Hearing.countDocuments(query);
    const hearings = await Hearing.find(query).populate('caseId', 'caseNumber title').sort({ time: 1 });
    return ApiResponse.success(res, { count, hearings });
  } catch (error) { next(error); }
};
