const Evidence = require('../models/Evidence');
const ApiResponse = require('../utils/apiResponse');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');

exports.getEvidence = async (req, res, next) => {
  try {
    const { caseId, fileType, search, page = 1, limit = 10 } = req.query;
    const query = {};
    if (caseId) query.caseId = caseId;
    if (fileType) query.fileType = fileType;
    if (search) query.title = { $regex: search, $options: 'i' };
    if (req.user.role === 'police') query.uploadedBy = req.user._id;
    const total = await Evidence.countDocuments(query);
    const evidence = await Evidence.find(query).populate('caseId', 'caseNumber title').populate('uploadedBy', 'name role')
      .skip((page - 1) * limit).limit(parseInt(limit)).sort({ createdAt: -1 });
    return ApiResponse.paginated(res, evidence, page, limit, total);
  } catch (error) { next(error); }
};

exports.uploadEvidence = async (req, res, next) => {
  try {
    if (!req.file) return ApiResponse.error(res, 'No file uploaded', 400);
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream({ folder: 'court-evidence', resource_type: 'auto' }, (err, r) => { if (err) reject(err); else resolve(r); });
      streamifier.createReadStream(req.file.buffer).pipe(stream);
    });
    const evidence = await Evidence.create({
      caseId: req.body.caseId, title: req.body.title, description: req.body.description,
      fileUrl: result.secure_url, cloudinaryId: result.public_id,
      fileType: req.body.fileType || 'document', uploadedBy: req.user._id, tags: req.body.tags ? req.body.tags.split(',') : [],
    });
    return ApiResponse.created(res, evidence, 'Evidence uploaded');
  } catch (error) { next(error); }
};

exports.verifyEvidence = async (req, res, next) => {
  try {
    const evidence = await Evidence.findByIdAndUpdate(req.params.id, { isVerified: true, verifiedBy: req.user._id, verifiedAt: new Date() }, { new: true });
    if (!evidence) return ApiResponse.error(res, 'Evidence not found', 404);
    return ApiResponse.success(res, evidence, 'Evidence verified');
  } catch (error) { next(error); }
};

exports.deleteEvidence = async (req, res, next) => {
  try {
    const evidence = await Evidence.findById(req.params.id);
    if (!evidence) return ApiResponse.error(res, 'Evidence not found', 404);
    if (evidence.cloudinaryId) await cloudinary.uploader.destroy(evidence.cloudinaryId);
    await evidence.deleteOne();
    return ApiResponse.success(res, null, 'Evidence deleted');
  } catch (error) { next(error); }
};

exports.getEvidenceStats = async (req, res, next) => {
  try {
    const query = {};
    if (req.user.role === 'police') query.uploadedBy = req.user._id;
    const total = await Evidence.countDocuments(query);
    const verified = await Evidence.countDocuments({ ...query, isVerified: true });
    const unverified = await Evidence.countDocuments({ ...query, isVerified: false });
    return ApiResponse.success(res, { total, verified, unverified });
  } catch (error) { next(error); }
};
