const mongoose = require('mongoose');

const evidenceSchema = new mongoose.Schema(
  {
    caseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Case',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Evidence title is required'],
    },
    description: {
      type: String,
      default: '',
    },
    fileUrl: {
      type: String,
      required: [true, 'File URL is required'],
    },
    cloudinaryId: {
      type: String,
      default: '',
    },
    fileType: {
      type: String,
      enum: ['image', 'document', 'video', 'audio', 'other'],
      default: 'document',
    },
    password: {
      type: String,
      default: '',
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    verifiedAt: Date,
    tags: [String],
  },
  { timestamps: true }
);

evidenceSchema.index({ caseId: 1 });
evidenceSchema.index({ uploadedBy: 1 });

module.exports = mongoose.model('Evidence', evidenceSchema);
