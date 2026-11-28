const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
    subject: { type: String, required: true, trim: true },
    entries: [
      {
        student: { type: mongoose.Schema.Types.ObjectId, ref: 'AttendanceStudent', required: true },
        status: { type: String, enum: ['Present', 'Absent'], required: true },
      },
    ],
  },
  { timestamps: true }
);

attendanceSchema.index({ date: 1, subject: 1 }, { unique: true });

module.exports = mongoose.model('AttendanceSession', attendanceSchema);
