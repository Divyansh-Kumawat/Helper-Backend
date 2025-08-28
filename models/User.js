const mongoose = require('mongoose');
const { Schema } = mongoose;

const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  type: { type: String, enum: ['user', 'professional_helper', 'casual_helper'], required: true },
  profession: String,
  address: String,
  aadhar: String,
  photo: String,
  wallet: { type: Number, default: 500 }
});

module.exports = mongoose.model('User', UserSchema);
