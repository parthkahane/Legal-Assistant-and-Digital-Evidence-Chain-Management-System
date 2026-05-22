const Judgment = require('../models/Judgment');
const Case = require('../models/Case');
const Notification = require('../models/Notification');
const ApiResponse = require('../utils/apiResponse');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

exports.getJudgments = async (req, res, next) => {
  try {
    const { caseId, verdict, search, page = 1, limit = 10 } = req.query;
    const query = {};
    if (caseId) query.caseId = caseId;
    if (verdict) query.verdict = verdict;
    if (search) query.title = { $regex: search, $options: 'i' };
    if (req.user.role === 'judge') query.judge = req.user._id;
    const total = await Judgment.countDocuments(query);
    const judgments = await Judgment.find(query).populate('caseId', 'caseNumber title').populate('judge', 'name')
      .skip((page - 1) * limit).limit(parseInt(limit)).sort({ createdAt: -1 });
    return ApiResponse.paginated(res, judgments, page, limit, total);
  } catch (error) { next(error); }
};

exports.createJudgment = async (req, res, next) => {
  try {
    let fileUrl = '', cloudinaryId = '';
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder: 'court-judgments', resource_type: 'auto' }, (err, r) => { if (err) reject(err); else resolve(r); });
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });
      fileUrl = result.secure_url;
      cloudinaryId = result.public_id;
    }
    const judgment = await Judgment.create({ ...req.body, judge: req.user._id, fileUrl, cloudinaryId });
    // Update case status
    if (req.body.caseId) {
      const c = await Case.findById(req.body.caseId);
      if (c) {
        c.status = 'closed'; c.closedDate = new Date();
        c.timeline.push({ action: 'Judgment Delivered', description: `Verdict: ${req.body.verdict}`, performedBy: req.user._id });
        await c.save();
        if (c.filedBy) {
          await Notification.create({ user: c.filedBy, title: 'Judgment Delivered', message: `Judgment for case ${c.caseNumber} has been delivered`, type: 'judgment' });
        }
      }
    }
    return ApiResponse.created(res, judgment, 'Judgment uploaded');
  } catch (error) { next(error); }
};

exports.getJudgment = async (req, res, next) => {
  try {
    const judgment = await Judgment.findById(req.params.id).populate('caseId', 'caseNumber title').populate('judge', 'name');
    if (!judgment) return ApiResponse.error(res, 'Judgment not found', 404);
    return ApiResponse.success(res, judgment);
  } catch (error) { next(error); }
};

exports.deleteJudgment = async (req, res, next) => {
  try {
    const judgment = await Judgment.findById(req.params.id);
    if (!judgment) return ApiResponse.error(res, 'Judgment not found', 404);
    if (judgment.cloudinaryId) await cloudinary.uploader.destroy(judgment.cloudinaryId);
    await judgment.deleteOne();
    return ApiResponse.success(res, null, 'Judgment deleted');
  } catch (error) { next(error); }
};
