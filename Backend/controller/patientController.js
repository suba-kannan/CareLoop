import HealthStat from '../model/HealthStat.js';
import Appointment from '../model/Appointment.js';
import Prescription from '../model/Prescription.js';
import RecoveryPlan from '../model/RecoveryPlan.js';
import User from '../model/User.js';
import { autoUpdateMissedAppointments } from '../utils/appointmentHelper.js';

export const getDashboardData = async (req, res) => {
  try {
    const healthStats = await HealthStat.find({ patient: req.user.id }).sort({ createdAt: 1 });
    let upcomingAppointments = await Appointment.find({ patient: req.user.id, status: { $ne: 'Cancelled' } }).sort({ date: 1 });
    upcomingAppointments = await autoUpdateMissedAppointments(upcomingAppointments);

    // Calculate dynamic metrics
    let avgMoodScore = 0;
    let recoveryAdherence = 0;
    
    if (healthStats.length > 0) {
      const totalMood = healthStats.reduce((sum, stat) => sum + stat.mood, 0);
      const totalRecovery = healthStats.reduce((sum, stat) => sum + stat.recovery, 0);
      avgMoodScore = (totalMood / healthStats.length).toFixed(1);
      recoveryAdherence = Math.round(totalRecovery / healthStats.length);
    }

    const appointmentsAttended = await Appointment.countDocuments({ patient: req.user.id, status: 'Confirmed' }); 

    res.json({
      healthStats,
      upcomingAppointments,
      metrics: {
        avgMoodScore,
        recoveryAdherence,
        appointmentsAttended
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAppointments = async (req, res) => {
  try {
    let appointments = await Appointment.find({ patient: req.user.id }).sort({ date: 1 });
    appointments = await autoUpdateMissedAppointments(appointments);
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const bookAppointment = async (req, res) => {
  try {
    const { doctorName, specialty, date, time } = req.body;
    
    const appointment = await Appointment.create({
      patient: req.user.id,
      doctor: doctorName,
      specialty,
      date,
      time,
      status: 'Confirmed'
    });
    
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getHealthVault = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.user.id }).populate('doctor', 'name');
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getRecoveryPlans = async (req, res) => {
  try {
    const plans = await RecoveryPlan.find({ patient: req.user.id }).populate('doctor', 'name');
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addMindSpaceLog = async (req, res) => {
  try {
    const { mood, recovery, dayName, note } = req.body;
    
    const newStat = await HealthStat.create({
      patient: req.user.id,
      dayName: dayName || new Date().toLocaleString('en-US', { weekday: 'short' }),
      mood,
      recovery: recovery || 50,
      note: note || ''
    });
    
    res.status(201).json(newStat);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: 'doctor' }).select('-password');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const appointment = await Appointment.findOneAndUpdate(
      { _id: id, patient: req.user.id },
      { status: 'Cancelled' },
      { new: true }
    );
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePatientProfile = async (req, res) => {
  try {
    const { name, contactNumber, bio, languages } = req.body;

    const patient = await User.findByIdAndUpdate(
      req.user.id,
      {
        name,
        contactNumber,
        bio,
        languages
      },
      { new: true }
    ).select('-password');

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const uploadPatientPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const photoUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    const patient = await User.findByIdAndUpdate(
      req.user.id,
      { profilePic: photoUrl },
      { new: true }
    ).select('-password');

    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addFamilyMember = async (req, res) => {
  try {
    const { name, relation, email } = req.body;
    if (!name || !relation) {
      return res.status(400).json({ message: 'Name and relation are required' });
    }

    const patient = await User.findById(req.user.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    patient.familyMembers.push({ name, relation, email });
    await patient.save();

    const updatedUser = await User.findById(req.user.id).select('-password');
    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDoctorsAccess = async (req, res) => {
  try {
    const patient = await User.findById(req.user.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    const doctors = await User.find({ role: 'doctor' }).select('name email specialty hospital profilePic');
    
    const accessList = doctors.map(doc => {
      const isGranted = patient.grantedDoctors.includes(doc._id);
      return {
        _id: doc._id,
        name: doc.name,
        email: doc.email,
        specialty: doc.specialty,
        hospital: doc.hospital,
        profilePic: doc.profilePic,
        isGranted
      };
    });

    res.json(accessList);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const toggleDoctorAccess = async (req, res) => {
  try {
    const { doctorId } = req.body;
    if (!doctorId) {
      return res.status(400).json({ message: 'Doctor ID is required' });
    }

    const patient = await User.findById(req.user.id);
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    const docIndex = patient.grantedDoctors.indexOf(doctorId);
    if (docIndex > -1) {
      patient.grantedDoctors.splice(docIndex, 1);
    } else {
      patient.grantedDoctors.push(doctorId);
    }

    await patient.save();

    const updatedUser = await User.findById(req.user.id).select('-password');
    res.json({
      user: updatedUser,
      message: 'Access toggled successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


