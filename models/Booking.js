const mongoose = require('mongoose');
const { Schema } = mongoose;

const BookingSchema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  helper: { type: Schema.Types.ObjectId, ref: 'User' },
  service: String,
  category: String,
  location: String,
  address: String,
  description: String,
  urgency: String,
  preferredTime: String,
  status: { type: String, default: 'Pending' }
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);
