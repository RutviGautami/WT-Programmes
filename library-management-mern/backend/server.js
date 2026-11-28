const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Book = require('./models/Book');
const Member = require('./models/Member');
const IssueRecord = require('./models/IssueRecord');

const PORT = process.env.PORT || 4001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/library_management_db';

const app = express();
app.use(cors());
app.use(express.json());

async function seedIfEmpty() {
  if ((await Book.countDocuments()) === 0) {
    await Book.insertMany([
      { bookCode: 'BK101', title: 'Clean Code', author: 'Robert C. Martin', category: 'Software Eng', totalCopies: 5, availableCopies: 5 },
      { bookCode: 'BK102', title: 'You Don\'t Know JS', author: 'Kyle Simpson', category: 'JavaScript', totalCopies: 4, availableCopies: 4 },
      { bookCode: 'BK103', title: 'MongoDB: The Definitive Guide', author: 'Shannon Bradshaw', category: 'Databases', totalCopies: 3, availableCopies: 3 },
    ]);
  }
  if ((await Member.countDocuments()) === 0) {
    await Member.insertMany([
      { memberId: 'MEM001', name: 'Aarav Patel', email: 'aarav@darshan.ac.in', department: 'CSE' },
      { memberId: 'MEM002', name: 'Diya Shah', email: 'diya@darshan.ac.in', department: 'IT' },
    ]);
  }
}

// Dashboard stats
app.get('/api/stats', async (req, res) => {
  try {
    const [totalBooks, totalMembers, activeIssues, books] = await Promise.all([
      Book.countDocuments(),
      Member.countDocuments(),
      IssueRecord.countDocuments({ status: 'Issued' }),
      Book.find({}, 'totalCopies availableCopies'),
    ]);
    const totalCopies = books.reduce((s, b) => s + b.totalCopies, 0);
    const availableCopies = books.reduce((s, b) => s + b.availableCopies, 0);
    res.json({ totalBooks, totalMembers, activeIssues, totalCopies, availableCopies });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Books CRUD
app.get('/api/books', async (req, res) => {
  const q = req.query.q ? { title: { $regex: req.query.q, $options: 'i' } } : {};
  const books = await Book.find(q).sort({ createdAt: -1 });
  res.json(books);
});

app.post('/api/books', async (req, res) => {
  try {
    const total = Number(req.body.totalCopies || 1);
    const book = await Book.create({
      ...req.body,
      totalCopies: total,
      availableCopies: req.body.availableCopies !== undefined ? Number(req.body.availableCopies) : total,
    });
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/books/:id', async (req, res) => {
  try {
    const updated = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ error: 'Book not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/books/:id', async (req, res) => {
  try {
    const deleted = await Book.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Book not found' });
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Members CRUD
app.get('/api/members', async (req, res) => {
  const members = await Member.find().sort({ createdAt: -1 });
  res.json(members);
});

app.post('/api/members', async (req, res) => {
  try {
    const member = await Member.create(req.body);
    res.status(201).json(member);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/members/:id', async (req, res) => {
  try {
    const deleted = await Member.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Member not found' });
    res.json({ message: 'Member deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Issue / Return Books
app.get('/api/issues', async (req, res) => {
  const records = await IssueRecord.find()
    .populate('book', 'bookCode title author')
    .populate('member', 'memberId name department')
    .sort({ createdAt: -1 });
  res.json(records);
});

app.post('/api/issues', async (req, res) => {
  try {
    const { bookId, memberId, dueDate } = req.body;
    const book = await Book.findById(bookId);
    if (!book) return res.status(404).json({ error: 'Book not found' });
    if (book.availableCopies < 1) return res.status(400).json({ error: 'No copies available' });

    const member = await Member.findById(memberId);
    if (!member) return res.status(404).json({ error: 'Member not found' });

    book.availableCopies -= 1;
    await book.save();

    const record = await IssueRecord.create({
      book: bookId,
      member: memberId,
      dueDate: dueDate || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
    const populated = await record.populate([
      { path: 'book', select: 'bookCode title author' },
      { path: 'member', select: 'memberId name department' },
    ]);
    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/issues/:id/return', async (req, res) => {
  try {
    const record = await IssueRecord.findById(req.params.id);
    if (!record) return res.status(404).json({ error: 'Issue record not found' });
    if (record.status === 'Returned') return res.status(400).json({ error: 'Already returned' });

    record.status = 'Returned';
    record.returnDate = new Date();
    await record.save();

    await Book.findByIdAndUpdate(record.book, { $inc: { availableCopies: 1 } });
    res.json(record);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

async function start() {
  await mongoose.connect(MONGO_URI);
  await seedIfEmpty();
  return app.listen(PORT, () => console.log(`Library Management API running at http://localhost:${PORT}`));
}

if (require.main === module) {
  start().catch((err) => { console.error(err); process.exit(1); });
}

module.exports = { app, start };
