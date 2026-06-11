import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  doctor: {
    type: String, // Or ObjectId ref 'User' later when doctors are implemented fully
    required: true,
  },
  specialty: {
    type: String,
    required: true,
  },
  date: {
    type: String, // Alternatively Date type
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Confirmed', 'Pending', 'Cancelled', 'Completed', 'Missed'],
    default: 'Pending',
  },
  notes: {
    type: String,
    default: '',
  },
  diagnosis: {
    type: String,
    default: '',
  }
}, { timestamps: true });

export default mongoose.model('Appointment', appointmentSchema);
