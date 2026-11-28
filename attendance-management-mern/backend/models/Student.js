const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    enrollmentNo: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    division: { type: String, default: 'CSE-3A', trim: true },
    semester: { type: Number, default: 3, min: 1, max: 8 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AttendanceStudent', studentSchema);
