const Case = require('../models/Case');
const Notification = require('../models/Notification');
const ActivityLog = require('../models/ActivityLog');
const ApiResponse = require('../utils/apiResponse');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

// @desc    Get all cases
// @route   GET /api/cases
exports.getCases = async (req, res, next) => {
  try {
    const { status, type, priority, search, page = 1, limit = 10 } = req.query;
    const query = {};

    if (status) query.status = status;
    if (type) query.type = type;
    if (priority) query.priority = priority;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { caseNumber: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    // Role-based filtering
    if (req.user.role === 'lawyer') {
      query.filedBy = req.user._id;
    } else if (req.user.role === 'police') {
      query.assignedPolice = req.user._id;
    }

    const total = await Case.countDocuments(query);
    const cases = await Case.find(query)
      .populate('filedBy', 'name email role')
      .populate('assignedJudge', 'name email')
      .populate('assignedPolice', 'name email')
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    return ApiResponse.paginated(res, cases, page, limit, total);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single case
// @route   GET /api/cases/:id
exports.getCase = async (req, res, next) => {
  try {
    const caseData = await Case.findById(req.params.id)
      .populate('filedBy', 'name email role')
      .populate('assignedJudge', 'name email')
      .populate('assignedPolice', 'name email')
      .populate('timeline.performedBy', 'name role');
    if (!caseData) return ApiResponse.error(res, 'Case not found', 404);
    return ApiResponse.success(res, caseData);
  } catch (error) {
    next(error);
  }
};

// @desc    Create case (Lawyer)
// @route   POST /api/cases
exports.createCase = async (req, res, next) => {
  try {
    const caseData = await Case.create({
      ...req.body,
      filedBy: req.user._id,
      timeline: [
        {
          action: 'Case Filed',
          description: `Case filed by ${req.user.name}`,
          performedBy: req.user._id,
        },
      ],
    });

    await ActivityLog.create({
      user: req.user._id,
      action: 'CASE_CREATED',
      details: `Case ${caseData.caseNumber} created`,
      resourceType: 'case',
      resourceId: caseData._id,
    });

    return ApiResponse.created(res, caseData, 'Case filed successfully');
  } catch (error) {
    next(error);
  }
};

// @desc    Update case
// @route   PUT /api/cases/:id
exports.updateCase = async (req, res, next) => {
  try {
    const caseData = await Case.findById(req.params.id);
    if (!caseData) return ApiResponse.error(res, 'Case not found', 404);

    Object.assign(caseData, req.body);

    if (req.body.status && req.body.status !== caseData.status) {
      caseData.timeline.push({
        action: `Status changed to ${req.body.status}`,
        description: req.body.statusNote || `Status updated by ${req.user.name}`,
        performedBy: req.user._id,
      });
    }

    await caseData.save();

    // Notify relevant users
    if (caseData.filedBy.toString() !== req.user._id.toString()) {
      await Notification.create({
        user: caseData.filedBy,
        title: 'Case Updated',
        message: `Case ${caseData.caseNumber} has been updated`,
        type: 'case',
        link: `/cases/${caseData._id}`,
      });
    }

    return ApiResponse.success(res, caseData, 'Case updated');
  } catch (error) {
    next(error);
  }
};

// @desc    Approve / Reject case (Judge)
// @route   PUT /api/cases/:id/approve
exports.approveCase = async (req, res, next) => {
  try {
    const caseData = await Case.findById(req.params.id);
    if (!caseData) return ApiResponse.error(res, 'Case not found', 404);

    const { action } = req.body; // 'approve' or 'reject'
    caseData.status = action === 'approve' ? 'active' : 'rejected';
    caseData.assignedJudge = req.user._id;
    caseData.timeline.push({
      action: action === 'approve' ? 'Case Approved' : 'Case Rejected',
      description: `Case ${action}d by Judge ${req.user.name}`,
      performedBy: req.user._id,
    });

    await caseData.save();

    await Notification.create({
      user: caseData.filedBy,
      title: action === 'approve' ? 'Case Approved' : 'Case Rejected',
      message: `Your case ${caseData.caseNumber} has been ${action}d`,
      type: 'case',
      link: `/cases/${caseData._id}`,
    });

    return ApiResponse.success(res, caseData, `Case ${action}d successfully`);
  } catch (error) {
    next(error);
  }
};

// @desc    Upload document to case
// @route   POST /api/cases/:id/documents
exports.uploadDocument = async (req, res, next) => {
  try {
    const caseData = await Case.findById(req.params.id);
    if (!caseData) return ApiResponse.error(res, 'Case not found', 404);

    if (!req.file) return ApiResponse.error(res, 'No file uploaded', 400);

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'court-documents', resource_type: 'auto' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      streamifier.createReadStream(req.file.buffer).pipe(stream);
    });

    caseData.documents.push({
      title: req.body.title || req.file.originalname,
      fileUrl: result.secure_url,
      cloudinaryId: result.public_id,
    });

    caseData.timeline.push({
      action: 'Document Uploaded',
      description: `Document "${req.body.title || req.file.originalname}" uploaded by ${req.user.name}`,
      performedBy: req.user._id,
    });

    await caseData.save();
    return ApiResponse.success(res, caseData, 'Document uploaded');
  } catch (error) {
    next(error);
  }
};

// @desc    Get case statistics
// @route   GET /api/cases/stats/overview
exports.getCaseStats = async (req, res, next) => {
  try {
    const query = {};
    if (req.user.role === 'lawyer') query.filedBy = req.user._id;
    if (req.user.role === 'police') query.assignedPolice = req.user._id;

    const total = await Case.countDocuments(query);
    const pending = await Case.countDocuments({ ...query, status: 'pending' });
    const active = await Case.countDocuments({ ...query, status: 'active' });
    const closed = await Case.countDocuments({ ...query, status: 'closed' });
    const rejected = await Case.countDocuments({ ...query, status: 'rejected' });
    const hearing = await Case.countDocuments({ ...query, status: 'hearing' });

    // Monthly data for charts
    const monthlyData = await Case.aggregate([
      { $match: query },
      {
        $group: {
          _id: { $month: '$createdAt' },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // Type distribution
    const typeData = await Case.aggregate([
      { $match: query },
      {
        $group: {
          _id: '$type',
          count: { $sum: 1 },
        },
      },
    ]);

    return ApiResponse.success(res, {
      total, pending, active, closed, rejected, hearing,
      monthlyData, typeData,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete case
// @route   DELETE /api/cases/:id
exports.deleteCase = async (req, res, next) => {
  try {
    const caseData = await Case.findById(req.params.id);
    if (!caseData) return ApiResponse.error(res, 'Case not found', 404);
    await caseData.deleteOne();
    return ApiResponse.success(res, null, 'Case deleted');
  } catch (error) {
    next(error);
  }
};
