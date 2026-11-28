// Lab 22.3: RESTful CRUD API for Product using NodeJS, Express and MongoDB
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Product = require('./models/Product');
const createCrudRouter = require('./lib/createCrudRouter');

const PORT = 3023;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/product_db';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/products', createCrudRouter(Product));

async function start() {
  await mongoose.connect(MONGO_URI);
  return app.listen(PORT, () => console.log(`Lab 22.3 Product CRUD API at http://localhost:${PORT}/api/products`));
}

if (require.main === module) {
  start().catch((err) => { console.error(err); process.exit(1); });
}

module.exports = { app, start };
