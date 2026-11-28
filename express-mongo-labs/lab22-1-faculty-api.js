// Lab 22.1: RESTful CRUD API for Faculty using NodeJS, Express and MongoDB
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Faculty = require('./models/Faculty');
const createCrudRouter = require('./lib/createCrudRouter');

const PORT = 3021;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/faculty_db';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/faculties', createCrudRouter(Faculty));

async function start() {
  await mongoose.connect(MONGO_URI);
  return app.listen(PORT, () => console.log(`Lab 22.1 Faculty CRUD API at http://localhost:${PORT}/api/faculties`));
}

if (require.main === module) {
  start().catch((err) => { console.error(err); process.exit(1); });
}

module.exports = { app, start };
