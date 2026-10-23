const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, unique: true },
  phone: { type: String, unique: true },
  password: { type: String },
  uid: { type: String, unique: true },
  cropHistory: [{ cropName: String, date: Date }],
});

module.exports = mongoose.model('User', userSchema);
