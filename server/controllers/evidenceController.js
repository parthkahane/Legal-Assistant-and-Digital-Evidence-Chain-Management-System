const Evidence = require('../models/Evidence');
const ApiResponse = require('../utils/apiResponse');
const cloudinary = require('../config/cloudinary');
const streamifier = require('streamifier');
const fs = require('fs');
const path = require('path');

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
    let fileUrl = '';
    let cloudinaryId = 'local_id_' + Date.now();

    try {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder: 'court-evidence', resource_type: 'auto' }, (err, r) => { if (err) reject(err); else resolve(r); });
        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });
      fileUrl = result.secure_url;
      cloudinaryId = result.public_id;
    } catch (uploadError) {
      console.warn("Cloudinary upload failed, saving locally:", uploadError.message);
      const filename = Date.now() + '_' + req.file.originalname.replace(/[^a-zA-Z0-9.]/g, '_');
      const uploadPath = path.join(__dirname, '../../client/uploads', filename);
      fs.writeFileSync(uploadPath, req.file.buffer);
      fileUrl = '/uploads/' + filename;
    }

    const evidence = await Evidence.create({
      caseId: req.body.caseId || null,
      firId: req.body.firId || null,
      title: req.body.title, 
      description: req.body.description,
      fileUrl: fileUrl, 
      cloudinaryId: cloudinaryId,
      fileType: req.body.fileType || 'document', 
      password: req.body.password || '',
      uploadedBy: req.user._id, 
      tags: req.body.tags ? req.body.tags.split(',') : [],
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

exports.verifyEvidencePassword = async (req, res, next) => {
  try {
    const evidence = await Evidence.findById(req.params.id);
    if (!evidence) return ApiResponse.error(res, 'Evidence not found', 404);
    
    // If no password is set, allow access
    if (!evidence.password) {
      return ApiResponse.success(res, { fileUrl: evidence.fileUrl });
    }
    
    // Check password
    if (req.body.password === evidence.password) {
      return ApiResponse.success(res, { fileUrl: evidence.fileUrl });
    } else {
      return ApiResponse.error(res, 'Incorrect password', 401);
    }
  } catch (error) { next(error); }
};
