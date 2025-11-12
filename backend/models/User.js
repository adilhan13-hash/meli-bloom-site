const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  email: String,
  passwordHash: String,
  role: { type: String, default: 'admin' }
});
module.exports = mongoose.models.User || mongoose.model('User', UserSchema);
