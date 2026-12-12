require('dotenv').config();
const express = require('express');
const cors = require('cors');

const { connectDatabase, isMongoReady } = require('./config/db');
const { initLocalStore } = require('./data/dataStore');
const { CATEGORIES, PRODUCTS, createInitialUsers } = require('./data/seedData');
const Product = require('./models/Product');
const Category = require('./models/Category');
const User = require('./models/User');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    database: isMongoReady() ? 'mongodb' : 'local-json',
    author: 'Vishal Kumar'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);

async function seedMongoIfEmpty() {
  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany(PRODUCTS);
    console.log('Seeded initial products to MongoDB');
  }

  const categoryCount = await Category.countDocuments();
  if (categoryCount === 0) {
    await Category.insertMany(CATEGORIES);
    console.log('Seeded initial categories to MongoDB');
  }

  const userCount = await User.countDocuments();
  if (userCount === 0) {
    const initialUsers = await createInitialUsers();
    await User.insertMany(initialUsers);
    console.log('Seeded initial demo users to MongoDB');
  }
}

async function startServer() {
  await initLocalStore();
  const mongoOk = await connectDatabase();
  if (mongoOk) {
    await seedMongoIfEmpty();
  }

  app.listen(PORT, () => {
    console.log(`Flipkart Clone API server running on http://localhost:${PORT}`);
  });
}

startServer();
