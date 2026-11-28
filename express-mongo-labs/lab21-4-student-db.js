// Lab 21.4: Create a Database/collection for student (visible in MongoDB Compass)
const mongoose = require('mongoose');
const Student = require('./models/Student');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student_db';

async function seedStudentDb() {
  await mongoose.connect(MONGO_URI);
  await Student.deleteMany({});
  await Student.insertMany([
    { enrollmentNo: '23010101001', name: 'Aarav Patel', branch: 'CSE', semester: 3, spi: 9.1 },
    { enrollmentNo: '23010101002', name: 'Diya Shah', branch: 'CSE', semester: 3, spi: 8.8 },
    { enrollmentNo: '23010101003', name: 'Rohan Mehta', branch: 'IT', semester: 3, spi: 8.5 },
  ]);
  console.log('Seeded student_db.students:', await Student.countDocuments());
  await mongoose.disconnect();
}

seedStudentDb().catch((err) => {
  console.error(err);
  process.exit(1);
});
