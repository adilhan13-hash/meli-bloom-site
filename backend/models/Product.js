const mongoose = require('mongoose');
const ProductSchema = new mongoose.Schema({
  title: String,
  description: String,
  price: Number,
  tags: [String],
  images: [String],
  stock: { type: Number, default: 999 },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.models.Product || mongoose.model('Product', ProductSchema);
