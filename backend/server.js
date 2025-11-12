const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();
const productsRouter = require('./routes/products');
const authRouter = require('./routes/auth');
const ordersRouter = require('./routes/orders');
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/products', productsRouter);
app.use('/api/auth', authRouter);
app.use('/api/orders', ordersRouter);
const PORT = process.env.PORT || 4000;
async function start() {
  try {
    if (process.env.MONGO_URI) {
      await mongoose.connect(process.env.MONGO_URI);
      console.log('Connected to MongoDB');
    } else {
      console.log('No MONGO_URI provided — running in memory mode (demo)');
    }
  } catch (err) {
    console.warn('MongoDB connection failed', err.message);
  }
  app.listen(PORT, ()=> console.log('Server running on', PORT));
}
start();
