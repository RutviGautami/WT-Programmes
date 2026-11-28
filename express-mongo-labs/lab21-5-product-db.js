// Lab 21.5: Create a Database/collection for product (visible in MongoDB Compass)
const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/product_db';

async function seedProductDb() {
  await mongoose.connect(MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany([
    { productId: 'P001', name: 'Wireless Mouse', category: 'Accessories', price: 799, stock: 25 },
    { productId: 'P002', name: 'Mechanical Keyboard', category: 'Accessories', price: 2499, stock: 12 },
    { productId: 'P003', name: '24" IPS Monitor', category: 'Displays', price: 11999, stock: 8 },
  ]);
  console.log('Seeded product_db.products:', await Product.countDocuments());
  await mongoose.disconnect();
}

seedProductDb().catch((err) => {
  console.error(err);
  process.exit(1);
});
