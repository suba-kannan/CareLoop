import mongoose from 'mongoose';

const recoveryPlanSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  progress: {
    type: Number, // 0-100
    default: 0,
  },
  status: {
    type: String,
    enum: ['On Track', 'Needs Attention', 'Completed'],
    default: 'On Track',
  }
}, { timestamps: true });

export default mongoose.model('RecoveryPlan', recoveryPlanSchema);
