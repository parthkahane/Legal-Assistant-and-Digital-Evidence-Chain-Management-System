const mongoose = require('mongoose');

const firSchema = new mongoose.Schema(
  {
    firNumber: {
      type: String,
      unique: true,
    },
    complainantName: {
      type: String,
      required: [true, 'Complainant name is required'],
    },
    complainantContact: {
      type: String,
      default: '',
    },
    respondentName: {
      type: String,
      default: 'Unknown',
    },
    description: {
      type: String,
      required: [true, 'FIR description is required'],
    },
    sections: {
      type: [String],
      default: [],
    },
    filedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    linkedCase: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Case',
    },
    status: {
      type: String,
      enum: ['registered', 'under-investigation', 'chargesheet-filed', 'closed'],
      default: 'registered',
    },
    location: {
      type: String,
      default: '',
    },
    dateOfIncident: {
      type: Date,
      required: [true, 'Date of incident is required'],
    },
    investigationOfficer: {
      type: String,
      default: '',
    },
    attachments: [
      {
        title: String,
        fileUrl: String,
        cloudinaryId: String,
      },
    ],
  },
  { timestamps: true }
);

firSchema.index({ firNumber: 1 });
firSchema.index({ filedBy: 1 });
firSchema.index({ status: 1 });

firSchema.pre('save', async function (next) {
  if (!this.firNumber) {
    const count = await mongoose.model('FIR').countDocuments();
    this.firNumber = `FIR-${new Date().getFullYear()}-${String(count + 1).padStart(5, '0')}`;
  }
  next();
});

module.exports = mongoose.model('FIR', firSchema);
