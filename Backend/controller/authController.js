import User from '../model/User.js';
import Appointment from '../model/Appointment.js';
import HealthStat from '../model/HealthStat.js';
import Prescription from '../model/Prescription.js';
import RecoveryPlan from '../model/RecoveryPlan.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { ADMIN_EMAIL, ADMIN_PASSWORD } from '../config/adminConfig.js';

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, specialty, experience, rating, availability } = req.body;

    // Prevent anyone from registering as an admin or registering with the admin email
    if (role === 'admin' || email === ADMIN_EMAIL) {
      return res.status(400).json({ message: 'Registration as admin or using the admin email is not allowed' });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'patient',
      specialty: specialty || (role === 'doctor' ? ['Cardiologist', 'Neurologist', 'General Physician', 'Pediatrician'][Math.floor(Math.random() * 4)] : undefined),
      experience: experience || (role === 'doctor' ? `${Math.floor(Math.random() * 15) + 5} years` : undefined),
      rating: rating || (role === 'doctor' ? (4.5 + Math.random() * 0.4).toFixed(1) : undefined),
      availability: availability || (role === 'doctor' ? 'Mon - Fri' : undefined)
    });

    if (user) {
      // Seed initial patient data if role is patient
      if (user.role === 'patient') {
        const stats = [
          { dayName: 'Mon', mood: 3, recovery: 70 },
          { dayName: 'Tue', mood: 4, recovery: 75 },
          { dayName: 'Wed', mood: 2, recovery: 65 },
          { dayName: 'Thu', mood: 5, recovery: 90 },
          { dayName: 'Fri', mood: 4, recovery: 85 },
          { dayName: 'Sat', mood: 4, recovery: 95 },
          { dayName: 'Sun', mood: 5, recovery: 100 },
        ].map(stat => ({ ...stat, patient: user._id }));

        await HealthStat.insertMany(stats);

        // Fetch any existing doctors to assign realistic appointment details, or fallback to mock name strings
        const existingDoctors = await User.find({ role: 'doctor' }).limit(2);
        const doctor1Name = existingDoctors[0] ? existingDoctors[0].name : 'Dr. Sarah Smith';
        const doctor1Specialty = existingDoctors[0] ? existingDoctors[0].specialty : 'Cardiologist';
        const doctor2Name = existingDoctors[1] ? existingDoctors[1].name : 'Dr. James Wilson';
        const doctor2Specialty = existingDoctors[1] ? existingDoctors[1].specialty : 'Dermatologist';

        const appointments = [
          { doctor: doctor1Name, specialty: doctor1Specialty, date: 'Oct 24, 2025', time: '10:30 AM', status: 'Confirmed' },
          { doctor: doctor2Name, specialty: doctor2Specialty, date: 'Oct 28, 2025', time: '02:00 PM', status: 'Pending' },
        ].map(appt => ({ ...appt, patient: user._id }));

        await Appointment.insertMany(appointments);
      }

      // Seed initial doctor data if role is doctor
      if (user.role === 'doctor') {
        const salt = await bcrypt.genSalt(10);
        const dummyPassword = await bcrypt.hash('password123', salt);

        // Helper to get or create mock patients uniquely
        const getOrCreatePatient = async (name, email) => {
          let pat = await User.findOne({ email });
          if (!pat) {
            pat = await User.create({ name, email, password: dummyPassword, role: 'patient' });
          }
          return pat;
        };

        const patient1 = await getOrCreatePatient('Emma Thompson', 'emma.t@example.com');
        const patient2 = await getOrCreatePatient('Michael Chen', 'michael.c@example.com');
        const patient3 = await getOrCreatePatient('Sarah Davis', 'sarah.d@example.com');

        // Create appointments
        await Appointment.insertMany([
          { patient: patient1._id, doctor: user.name, specialty: user.specialty, date: 'Oct 24, 2025', time: '09:00 AM', status: 'Confirmed' },
          { patient: patient2._id, doctor: user.name, specialty: user.specialty, date: 'Oct 24, 2025', time: '11:00 AM', status: 'Pending' },
          { patient: patient3._id, doctor: user.name, specialty: user.specialty, date: 'Oct 25, 2025', time: '10:30 AM', status: 'Confirmed' },
        ]);

        // Create prescriptions
        await Prescription.insertMany([
          { patient: patient1._id, doctor: user._id, medication: 'Amoxicillin', dosage: '500mg', frequency: 'Twice daily', duration: '7 days', status: 'Active' },
          { patient: patient2._id, doctor: user._id, medication: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', duration: '30 days', status: 'Active' },
        ]);

        // Create recovery plans
        await RecoveryPlan.insertMany([
          { patient: patient1._id, doctor: user._id, title: 'Post-Surgery Rehab', description: 'Daily stretching and light walks.', progress: 45, status: 'On Track' },
          { patient: patient3._id, doctor: user._id, title: 'Cardiac Wellness', description: 'Low sodium diet and cardio exercises.', progress: 80, status: 'On Track' },
        ]);
      }

      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        specialty: user.specialty,
        experience: user.experience,
        rating: user.rating,
        availability: user.availability,
        healthStatus: user.healthStatus,
        condition: user.condition,
        lastVisit: user.lastVisit,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if logging in as admin with credentials defined in code
    if (email === ADMIN_EMAIL) {
      if (password === ADMIN_PASSWORD) {
        // Upsert admin user in database to ensure a valid Mongo ID exists
        let adminUser = await User.findOne({ role: 'admin' });
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, salt);

        if (!adminUser) {
          adminUser = await User.create({
            name: 'Administrator',
            email: ADMIN_EMAIL,
            password: hashedPassword,
            role: 'admin'
          });
        } else {
          // If the admin user exists, update their email and password if they changed in code/env
          if (adminUser.email !== ADMIN_EMAIL || !(await bcrypt.compare(ADMIN_PASSWORD, adminUser.password))) {
            adminUser.email = ADMIN_EMAIL;
            adminUser.password = hashedPassword;
            await adminUser.save();
          }
        }

        return res.json({
          _id: adminUser._id,
          name: adminUser.name,
          email: adminUser.email,
          role: 'admin',
          token: generateToken(adminUser._id, 'admin'),
        });
      } else {
        return res.status(401).json({ message: 'Invalid email or password' });
      }
    }

    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        specialty: user.specialty,
        experience: user.experience,
        rating: user.rating,
        availability: user.availability,
        healthStatus: user.healthStatus,
        condition: user.condition,
        lastVisit: user.lastVisit,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
