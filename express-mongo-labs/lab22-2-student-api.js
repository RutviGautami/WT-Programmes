// Lab 22.2: RESTful CRUD API for Student using NodeJS, Express and MongoDB
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Student = require('./models/Student');
const createCrudRouter = require('./lib/createCrudRouter');

const PORT = 3022;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student_db';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/students', createCrudRouter(Student));

async function start() {
  await mongoose.connect(MONGO_URI);
  return app.listen(PORT, () => console.log(`Lab 22.2 Student CRUD API at http://localhost:${PORT}/api/students`));
}

if (require.main === module) {
  start().catch((err) => { console.error(err); process.exit(1); });
}

module.exports = { app, start };
