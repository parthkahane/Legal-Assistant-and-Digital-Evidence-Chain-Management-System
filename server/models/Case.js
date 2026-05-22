const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema(
  {
    caseNumber: {
      type: String,
      unique: true,
    },
    title: {
      type: String,
      required: [true, 'Case title is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Case description is required'],
    },
    type: {
      type: String,
      enum: ['criminal', 'civil', 'family', 'corporate', 'constitutional', 'other'],
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'active', 'hearing', 'closed', 'rejected'],
      default: 'pending',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'urgent'],
      default: 'medium',
    },
    filedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    assignedJudge: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    assignedPolice: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    plaintiff: { type: String, default: '' },
    defendant: { type: String, default: '' },
    courtName: { type: String, default: '' },
    filingDate: { type: Date, default: Date.now },
    nextHearingDate: { type: Date },
    closedDate: { type: Date },
    timeline: [
      {
        action: String,
        description: String,
        performedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        date: { type: Date, default: Date.now },
      },
    ],
    documents: [
      {
        title: String,
        fileUrl: String,
        cloudinaryId: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

caseSchema.index({ caseNumber: 1 });
caseSchema.index({ status: 1 });
caseSchema.index({ filedBy: 1 });
caseSchema.index({ assignedJudge: 1 });

caseSchema.pre('save', async function (next) {
  if (!this.caseNumber) {
    const count = await mongoose.model('Case').countDocuments();
    this.caseNumber = `CASE-${new Date().getFullYear()}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Case', caseSchema);
