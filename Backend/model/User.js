import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['patient', 'doctor', 'admin'],
    default: 'patient',
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Suspended'],
    default: 'Active',
  },
  // Patient specific fields
  healthStatus: {
    type: String,
    default: 'Stable',
  },
  condition: {
    type: String,
    default: 'General Checkup',
  },
  lastVisit: {
    type: String,
    default: 'Never',
  },
  familyMembers: [{
    name: { type: String, required: true },
    relation: { type: String, required: true },
    email: { type: String }
  }],
  grantedDoctors: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  // Doctor specific fields
  specialty: {
    type: String,
    default: 'General Physician',
  },
  experience: {
    type: String,
    default: '5 years',
  },
  rating: {
    type: String,
    default: '4.8',
  },
  availability: {
    type: String,
    default: 'Mon - Fri',
  },
  hospital: {
    type: String,
    default: '',
  },
  licenseNumber: {
    type: String,
    default: '',
  },
  bio: {
    type: String,
    default: '',
  },
  consultationFee: {
    type: Number,
    default: 100,
  },
  medicalSchool: {
    type: String,
    default: '',
  },
  contactNumber: {
    type: String,
    default: '',
  },
  consultationType: {
    type: String,
    default: 'Both',
  },
  pendingReviewsCount: {
    type: Number,
    default: 12,
  },
  activeAlertsCount: {
    type: Number,
    default: 3,
  },
  profilePic: {
    type: String,
    default: '',
  }
}, { timestamps: true });

export default mongoose.model('User', userSchema);
