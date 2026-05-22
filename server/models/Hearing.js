const mongoose = require('mongoose');

const hearingSchema = new mongoose.Schema(
  {
    caseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Case',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Hearing title is required'],
    },
    date: {
      type: Date,
      required: [true, 'Hearing date is required'],
    },
    time: {
      type: String,
      required: [true, 'Hearing time is required'],
    },
    courtRoom: {
      type: String,
      default: 'Court Room 1',
    },
    judge: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    agenda: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['scheduled', 'in-progress', 'completed', 'postponed', 'cancelled'],
      default: 'scheduled',
    },
    notes: {
      type: String,
      default: '',
    },
    attendees: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        role: String,
      },
    ],
    nextHearingDate: Date,
  },
  { timestamps: true }
);

hearingSchema.index({ date: 1 });
hearingSchema.index({ caseId: 1 });
hearingSchema.index({ judge: 1 });

module.exports = mongoose.model('Hearing', hearingSchema);
