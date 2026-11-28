// Lab 20.4: Setup documents in MongoDB (connects to local MongoDB and inserts sample documents)
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wt_lab20';

async function run() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB:', MONGO_URI);

  const db = mongoose.connection.db;
  const col = db.collection('courses');
  await col.deleteMany({});
  const result = await col.insertMany([
    { code: '2301CS303', title: 'Web Technology', semester: 3, credits: 5 },
    { code: '2301CS301', title: 'Data Structures', semester: 3, credits: 5 },
    { code: '2301CS302', title: 'Database Management Systems', semester: 3, credits: 4 },
  ]);

  console.log('Inserted document count:', result.insertedCount);
  const docs = await col.find({}).toArray();
  console.log('Documents in wt_lab20.courses:', docs);

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
