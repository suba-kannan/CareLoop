import mongoose from 'mongoose';

const healthStatSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  dayName: {
    type: String, // e.g., 'Mon', 'Tue'
    required: true,
  },
  mood: {
    type: Number, // 1-5
    required: true,
  },
  recovery: {
    type: Number, // 0-100
    required: true,
  },
  note: {
    type: String,
    default: ''
  }
}, { timestamps: true });

export default mongoose.model('HealthStat', healthStatSchema);
