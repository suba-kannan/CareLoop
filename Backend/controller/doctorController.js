import User from '../model/User.js';
import Appointment from '../model/Appointment.js';
import Prescription from '../model/Prescription.js';
import RecoveryPlan from '../model/RecoveryPlan.js';
import HealthStat from '../model/HealthStat.js';
import { autoUpdateMissedAppointments } from '../utils/appointmentHelper.js';

export const getDashboardData = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const doctor = await User.findById(doctorId);

    // Get patients who have appointments or prescriptions with this doctor
    const uniquePatientIds = await Appointment.distinct('patient', { doctor: doctor.name });
    const patients = await User.find({ _id: { $in: uniquePatientIds } }).limit(5);

    let appointments = await Appointment.find({ doctor: doctor.name, status: { $ne: 'Cancelled' } }).populate('patient', 'name').sort({ date: 1 });
    appointments = await autoUpdateMissedAppointments(appointments);

    const metrics = {
      totalPatients: uniquePatientIds.length,
      appointmentsToday: appointments.length,
      pendingReviews: doctor.pendingReviewsCount || 0,
      activeAlerts: doctor.activeAlertsCount || 0
    };

    // Calculate monthly stats from actual appointments
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const monthlyCounts = {};
    
    // Initialize current and previous 5 months
    const currentMonthIndex = new Date().getMonth();
    for (let i = 5; i >= 0; i--) {
      const idx = (currentMonthIndex - i + 12) % 12;
      monthlyCounts[months[idx]] = 0;
    }
    
    appointments.forEach(appt => {
      let monthName = '';
      if (appt.date && appt.date.includes(',')) {
        monthName = appt.date.split(' ')[0];
      } else if (appt.date) {
        const dateObj = new Date(appt.date);
        if (!isNaN(dateObj)) {
          monthName = months[dateObj.getMonth()];
        }
      }
      if (monthName && monthlyCounts[monthName] !== undefined) {
        monthlyCounts[monthName]++;
      }
    });

    const monthlyStats = Object.keys(monthlyCounts).map(name => ({
      name,
      patients: monthlyCounts[name]
    }));

    // Calculate symptom distribution dynamically
    const specialtyToSymptom = {
      'Cardiologist': 'Chest Pain',
      'Dermatologist': 'Skin Rash',
      'General Physician': 'Fever',
      'Pediatrician': 'Fever',
      'Neurologist': 'Headache',
      'Psychiatrist': 'Anxiety',
      'Dentist': 'Tooth Ache',
      'Gastroenterologist': 'Stomach Ache'
    };

    const symptomCounts = {
      'Chest Pain': 0,
      'Fever': 0,
      'Checkup': 0,
      'Others': 0
    };

    appointments.forEach(appt => {
      const symptom = specialtyToSymptom[appt.specialty] || 'Checkup';
      if (symptomCounts[symptom] !== undefined) {
        symptomCounts[symptom]++;
      } else {
        symptomCounts['Others']++;
      }
    });

    const totalAppts = appointments.length;
    const symptomData = [
      { name: 'Chest Pain', value: totalAppts > 0 ? Math.round((symptomCounts['Chest Pain'] / totalAppts) * 100) : 0, color: '#6B3FA0' },
      { name: 'Fever', value: totalAppts > 0 ? Math.round((symptomCounts['Fever'] / totalAppts) * 100) : 0, color: '#9B6FD6' },
      { name: 'Checkup', value: totalAppts > 0 ? Math.round((symptomCounts['Checkup'] / totalAppts) * 100) : 0, color: '#F4845F' },
      { name: 'Others', value: totalAppts > 0 ? Math.round((symptomCounts['Others'] / totalAppts) * 100) : 0, color: '#64748B' },
    ];

    res.json({
      metrics,
      recentPatients: patients,
      upcomingAppointments: appointments,
      monthlyStats,
      symptomData
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPatients = async (req, res) => {
  try {
    const doctor = await User.findById(req.user.id);
    const uniquePatientIds = await Appointment.distinct('patient', { doctor: doctor.name });
    
    const patients = await User.find({ _id: { $in: uniquePatientIds } }).select('-password');
    
    // Compile dynamic history timeline for each patient
    const enrichedPatients = await Promise.all(patients.map(async (p) => {
      const isAccessGranted = p.grantedDoctors && p.grantedDoctors.some(id => id.toString() === req.user.id.toString());
      
      let appointments = await Appointment.find({ patient: p._id, doctor: doctor.name }).sort({ createdAt: -1 });
      appointments = await autoUpdateMissedAppointments(appointments);
      const prescriptions = isAccessGranted ? await Prescription.find({ patient: p._id }).sort({ createdAt: -1 }) : [];
      const plans = isAccessGranted ? await RecoveryPlan.find({ patient: p._id }).sort({ createdAt: -1 }) : [];
      const wellnessLogs = isAccessGranted ? await HealthStat.find({ patient: p._id }).sort({ createdAt: -1 }) : [];
      
      const history = [];
      
      appointments.forEach(appt => {
        history.push({
          date: appt.date || new Date(appt.createdAt).toLocaleDateString(),
          type: 'Consultation',
          note: appt.notes || `Consulted for ${appt.specialty} check-up. Diagnosis: ${appt.diagnosis || 'None'}`
        });
      });
      
      if (isAccessGranted) {
        prescriptions.forEach(pres => {
          history.push({
            date: new Date(pres.createdAt).toLocaleDateString(),
            type: 'Prescription',
            note: `Prescribed ${pres.medication} (${pres.dosage}, ${pres.frequency}) for ${pres.duration}.`
          });
        });
        
        plans.forEach(plan => {
          history.push({
            date: new Date(plan.createdAt).toLocaleDateString(),
            type: 'Recovery Plan',
            note: `Created recovery plan: "${plan.title}". Progress: ${plan.progress}%.`
          });
        });

        wellnessLogs.forEach(log => {
          history.push({
            date: new Date(log.createdAt).toLocaleDateString(),
            type: 'Wellness Log',
            note: `Daily compliance check-in. Notes: "${log.note || 'None'}" (Mood: ${log.mood}/5, Recovery Progress: ${log.recovery}%)`
          });
        });
      }
      
      // Sort timeline newest first
      history.sort((a, b) => new Date(b.date) - new Date(a.date));
      
      // Fallback if history is completely empty
      if (history.length === 0) {
        history.push({
          date: 'Recent',
          type: 'Consultation',
          note: 'Patient record created.'
        });
      }
      
      return {
        ...p.toObject(),
        lastVisit: p.lastVisit || 'Never',
        status: p.healthStatus || 'Stable',
        condition: p.condition || 'General Checkup',
        history,
        isAccessGranted
      };
    }));

    res.json(enrichedPatients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePatientCondition = async (req, res) => {
  try {
    const { id } = req.params;
    const { healthStatus, condition } = req.body;
    const patient = await User.findByIdAndUpdate(id, { healthStatus, condition }, { new: true }).select('-password');
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAppointments = async (req, res) => {
  try {
    const doctor = await User.findById(req.user.id);
    let appointments = await Appointment.find({ doctor: doctor.name }).populate('patient', 'name').sort({ date: 1 });
    appointments = await autoUpdateMissedAppointments(appointments);
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const scheduleFollowUp = async (req, res) => {
  try {
    const { patientId, date, time } = req.body;
    const doctor = await User.findById(req.user.id);
    
    const appointment = await Appointment.create({
      patient: patientId,
      doctor: doctor.name,
      specialty: doctor.specialty || 'General Physician',
      date,
      time,
      status: 'Confirmed'
    });
    
    const populated = await Appointment.findById(appointment._id).populate('patient', 'name');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes, diagnosis } = req.body;
    
    const updateData = { status };
    if (notes !== undefined) updateData.notes = notes;
    if (diagnosis !== undefined) updateData.diagnosis = diagnosis;
    
    const appointment = await Appointment.findByIdAndUpdate(id, updateData, { new: true }).populate('patient', 'name');
    
    // If status is Completed, also update lastVisit for the patient
    if (status === 'Completed') {
      await User.findByIdAndUpdate(appointment.patient._id, {
        lastVisit: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
      });
    }
    
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPrescriptions = async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ doctor: req.user.id }).populate('patient', 'name').sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addPrescription = async (req, res) => {
  try {
    const { patientId, medication, dosage, frequency, duration } = req.body;
    const prescription = await Prescription.create({
      doctor: req.user.id,
      patient: patientId,
      medication,
      dosage,
      frequency,
      duration
    });
    
    const populated = await Prescription.findById(prescription._id).populate('patient', 'name');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getRecoveryPlans = async (req, res) => {
  try {
    const plans = await RecoveryPlan.find({ doctor: req.user.id }).populate('patient', 'name').sort({ createdAt: -1 });
    res.json(plans);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const addRecoveryPlan = async (req, res) => {
  try {
    const { patientId, title, description } = req.body;
    const plan = await RecoveryPlan.create({
      doctor: req.user.id,
      patient: patientId,
      title,
      description
    });
    const populated = await RecoveryPlan.findById(plan._id).populate('patient', 'name');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateDoctorProfile = async (req, res) => {
  try {
    const { 
      specialty, experience, availability, hospital, 
      licenseNumber, bio, consultationFee, medicalSchool, 
      contactNumber, consultationType 
    } = req.body;

    const doctor = await User.findByIdAndUpdate(
      req.user.id,
      {
        specialty,
        experience,
        availability,
        hospital,
        licenseNumber,
        bio,
        consultationFee,
        medicalSchool,
        contactNumber,
        consultationType
      },
      { new: true }
    ).select('-password');

    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const uploadDoctorPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const photoUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    const doctor = await User.findByIdAndUpdate(
      req.user.id,
      { profilePic: photoUrl },
      { new: true }
    ).select('-password');

    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
