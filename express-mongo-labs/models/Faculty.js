const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema(
  {
    facultyId: { type: String, required: true, unique: true, trim: true },
    name: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    experience: { type: Number, required: true, min: 0 },
    email: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Faculty', facultySchema);
