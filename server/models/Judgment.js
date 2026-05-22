const mongoose = require('mongoose');

const judgmentSchema = new mongoose.Schema(
  {
    caseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Case',
      required: true,
    },
    judge: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Judgment title is required'],
    },
    summary: {
      type: String,
      required: [true, 'Judgment summary is required'],
    },
    verdict: {
      type: String,
      enum: ['guilty', 'not-guilty', 'dismissed', 'settled', 'pending'],
      default: 'pending',
    },
    sentence: {
      type: String,
      default: '',
    },
    fileUrl: {
      type: String,
      default: '',
    },
    cloudinaryId: {
      type: String,
      default: '',
    },
    pronouncedDate: {
      type: Date,
      default: Date.now,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

judgmentSchema.index({ caseId: 1 });
judgmentSchema.index({ judge: 1 });

module.exports = mongoose.model('Judgment', judgmentSchema);
