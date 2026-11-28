// Lab 21.3: Create a Database/collection for faculty (visible in MongoDB Compass)
const mongoose = require('mongoose');
const Faculty = require('./models/Faculty');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/faculty_db';

async function seedFacultyDb() {
  await mongoose.connect(MONGO_URI);
  await Faculty.deleteMany({});
  await Faculty.insertMany([
    { facultyId: 'F001', name: 'Dr. Gopi Sanghani', department: 'CSE', experience: 18, email: 'gopi@darshan.ac.in' },
    { facultyId: 'F002', name: 'Prof. Arjun Bala', department: 'CSE', experience: 12, email: 'arjun@darshan.ac.in' },
    { facultyId: 'F003', name: 'Dr. Pradyumansinh Jadeja', department: 'CSE', experience: 15, email: 'pradyuman@darshan.ac.in' },
  ]);
  console.log('Seeded faculty_db.faculties:', await Faculty.countDocuments());
  await mongoose.disconnect();
}

seedFacultyDb().catch((err) => {
  console.error(err);
  process.exit(1);
});
