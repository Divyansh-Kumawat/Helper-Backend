const mongoose = require('mongoose');
const { Schema } = mongoose;

const HelperSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  profession: { type: String, required: true },
  address: String,
  aadhar: String,
  photo: String,
  wallet: { type: Number, default: 500 }
});

module.exports = mongoose.model('Helper', HelperSchema);
