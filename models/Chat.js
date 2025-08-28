import mongoose from 'mongoose';
const { Schema } = mongoose;

const MessageSchema = new Schema({
  sender: { type: Schema.Types.ObjectId, ref: 'User' },
  message: String,
  timestamp: { type: Date, default: Date.now }
});

const ChatSchema = new Schema({
  booking: { type: Schema.Types.ObjectId, ref: 'Booking' },
  user: { type: Schema.Types.ObjectId, ref: 'User' },
  helper: { type: Schema.Types.ObjectId, ref: 'User' },
  messages: [MessageSchema]
}, { timestamps: true });

export default mongoose.model('Chat', ChatSchema);
