const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Student = require('./models/Student');
const Attendance = require('./models/Attendance');

const PORT = process.env.PORT || 4002;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/attendance_management_db';

const app = express();
app.use(cors());
app.use(express.json());

async function seedIfEmpty() {
  if ((await Student.countDocuments()) === 0) {
    const inserted = await Student.insertMany([
      { enrollmentNo: '23010101001', name: 'Aarav Patel', division: 'CSE-3A', semester: 3 },
      { enrollmentNo: '23010101002', name: 'Diya Shah', division: 'CSE-3A', semester: 3 },
      { enrollmentNo: '23010101003', name: 'Rohan Mehta', division: 'CSE-3A', semester: 3 },
      { enrollmentNo: '23010101004', name: 'Kavya Joshi', division: 'CSE-3A', semester: 3 },
    ]);

    const today = new Date().toISOString().slice(0, 10);
    await Attendance.create({
      date: today,
      subject: '2301CS303 - Web Technology',
      entries: inserted.map((s, idx) => ({
        student: s._id,
        status: idx === 2 ? 'Absent' : 'Present',
      })),
    });
  }
}

// Students CRUD
app.get('/api/students', async (req, res) => {
  const students = await Student.find().sort({ enrollmentNo: 1 });
  res.json(students);
});

app.post('/api/students', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/students/:id', async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Student not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Attendance sessions
app.get('/api/attendance', async (req, res) => {
  const filter = {};
  if (req.query.date) filter.date = req.query.date;
  if (req.query.subject) filter.subject = req.query.subject;
  const sessions = await Attendance.find(filter)
    .populate('entries.student', 'enrollmentNo name division')
    .sort({ date: -1 });
  res.json(sessions);
});

app.post('/api/attendance', async (req, res) => {
  try {
    const { date, subject, entries } = req.body;
    if (!date || !subject || !Array.isArray(entries)) {
      return res.status(400).json({ error: 'date, subject, and entries array are required' });
    }
    const saved = await Attendance.findOneAndUpdate(
      { date, subject },
      { date, subject, entries },
      { upsert: true, new: true, runValidators: true }
    ).populate('entries.student', 'enrollmentNo name division');
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/attendance/:id', async (req, res) => {
  try {
    const deleted = await Attendance.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Session not found' });
    res.json({ message: 'Session deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Per-student percentage report
app.get('/api/attendance/report', async (req, res) => {
  try {
    const [students, sessions] = await Promise.all([
      Student.find().sort({ enrollmentNo: 1 }),
      Attendance.find(),
    ]);

    const report = students.map((student) => {
      let total = 0;
      let present = 0;
      sessions.forEach((session) => {
        const match = session.entries.find((e) => String(e.student) === String(student._id));
        if (match) {
          total++;
          if (match.status === 'Present') present++;
        }
      });
      const percentage = total ? Number(((present / total) * 100).toFixed(1)) : 0;
      return {
        _id: student._id,
        enrollmentNo: student.enrollmentNo,
        name: student.name,
        division: student.division,
        totalClasses: total,
        presentClasses: present,
        absentClasses: total - present,
        percentage,
      };
    });

    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function start() {
  await mongoose.connect(MONGO_URI);
  await seedIfEmpty();
  return app.listen(PORT, () => console.log(`Attendance Management API running at http://localhost:${PORT}`));
}

if (require.main === module) {
  start().catch((err) => { console.error(err); process.exit(1); });
}

module.exports = { app, start };
