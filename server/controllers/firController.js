const FIR = require('../models/FIR');
const Notification = require('../models/Notification');
const ActivityLog = require('../models/ActivityLog');
const ApiResponse = require('../utils/apiResponse');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

exports.getFIRs = async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (search) {
      query.$or = [
        { firNumber: { $regex: search, $options: 'i' } },
        { complainantName: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }
    if (req.user.role === 'police') query.filedBy = req.user._id;
    const total = await FIR.countDocuments(query);
    const firs = await FIR.find(query).populate('filedBy', 'name').populate('linkedCase', 'caseNumber title')
      .skip((page - 1) * limit).limit(parseInt(limit)).sort({ createdAt: -1 });
    return ApiResponse.paginated(res, firs, page, limit, total);
  } catch (error) { next(error); }
};

exports.getFIR = async (req, res, next) => {
  try {
    const fir = await FIR.findById(req.params.id).populate('filedBy', 'name email').populate('linkedCase', 'caseNumber title');
    if (!fir) return ApiResponse.error(res, 'FIR not found', 404);
    return ApiResponse.success(res, fir);
  } catch (error) { next(error); }
};

exports.createFIR = async (req, res, next) => {
  try {
    const fir = await FIR.create({ ...req.body, filedBy: req.user._id });
    await ActivityLog.create({ user: req.user._id, action: 'FIR_CREATED', details: `FIR ${fir.firNumber} created`, resourceType: 'fir', resourceId: fir._id });
    return ApiResponse.created(res, fir, 'FIR registered successfully');
  } catch (error) { next(error); }
};

exports.updateFIR = async (req, res, next) => {
  try {
    const fir = await FIR.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!fir) return ApiResponse.error(res, 'FIR not found', 404);
    return ApiResponse.success(res, fir, 'FIR updated');
  } catch (error) { next(error); }
};

exports.uploadFIRAttachment = async (req, res, next) => {
  try {
    const fir = await FIR.findById(req.params.id);
    if (!fir) return ApiResponse.error(res, 'FIR not found', 404);
    if (!req.file) return ApiResponse.error(res, 'No file uploaded', 400);
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream({ folder: 'court-fir-attachments', resource_type: 'auto' }, (err, r) => { if (err) reject(err); else resolve(r); });
      streamifier.createReadStream(req.file.buffer).pipe(stream);
    });
    fir.attachments.push({ title: req.body.title || req.file.originalname, fileUrl: result.secure_url, cloudinaryId: result.public_id });
    await fir.save();
    return ApiResponse.success(res, fir, 'Attachment uploaded');
  } catch (error) { next(error); }
};

exports.getFIRStats = async (req, res, next) => {
  try {
    const query = {};
    if (req.user.role === 'police') query.filedBy = req.user._id;
    const total = await FIR.countDocuments(query);
    const registered = await FIR.countDocuments({ ...query, status: 'registered' });
    const underInvestigation = await FIR.countDocuments({ ...query, status: 'under-investigation' });
    const chargesheetFiled = await FIR.countDocuments({ ...query, status: 'chargesheet-filed' });
    const closed = await FIR.countDocuments({ ...query, status: 'closed' });
    const monthlyData = await FIR.aggregate([{ $match: query }, { $group: { _id: { $month: '$createdAt' }, count: { $sum: 1 } } }, { $sort: { _id: 1 } }]);
    return ApiResponse.success(res, { total, registered, underInvestigation, chargesheetFiled, closed, monthlyData });
  } catch (error) { next(error); }
};

exports.deleteFIR = async (req, res, next) => {
  try {
    await FIR.findByIdAndDelete(req.params.id);
    return ApiResponse.success(res, null, 'FIR deleted');
  } catch (error) { next(error); }
};
