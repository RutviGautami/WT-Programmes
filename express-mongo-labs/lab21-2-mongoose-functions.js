// Lab 21.2: Demonstrate the use of Mongoose functions
const mongoose = require('mongoose');
const Faculty = require('./models/Faculty');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wt_lab21_demo';

async function run() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to:', MONGO_URI);

  await Faculty.deleteMany({});

  // 1. create()
  const f1 = await Faculty.create({
    facultyId: 'FAC101',
    name: 'Dr. Gopi Sanghani',
    department: 'CSE',
    experience: 18,
    email: 'gopi.sanghani@darshan.ac.in',
  });
  console.log('create():', f1.name);

  // 2. insertMany()
  await Faculty.insertMany([
    { facultyId: 'FAC102', name: 'Prof. Arjun Bala', department: 'CSE', experience: 12 },
    { facultyId: 'FAC103', name: 'Prof. Shruti Maniar', department: 'CSE', experience: 8 },
  ]);

  // 3. find(), findOne(), findById(), countDocuments()
  const all = await Faculty.find();
  console.log('find() count:', all.length);
  const one = await Faculty.findOne({ facultyId: 'FAC102' });
  console.log('findOne():', one?.name);
  const byId = await Faculty.findById(f1._id);
  console.log('findById():', byId?.facultyId);

  // 4. findByIdAndUpdate() & updateOne()
  const updated = await Faculty.findByIdAndUpdate(f1._id, { experience: 19 }, { new: true });
  console.log('findByIdAndUpdate() experience:', updated.experience);

  await Faculty.updateOne({ facultyId: 'FAC102' }, { $set: { experience: 13 } });

  // 5. deleteOne() & countDocuments()
  await Faculty.deleteOne({ facultyId: 'FAC103' });
  const remaining = await Faculty.countDocuments();
  console.log('countDocuments() after deleteOne():', remaining);

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
