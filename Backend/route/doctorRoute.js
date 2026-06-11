import express from 'express';
import { 
  getDashboardData, 
  getPatients, 
  updatePatientCondition,
  getAppointments,
  scheduleFollowUp,
  updateAppointmentStatus,
  getPrescriptions,
  addPrescription,
  getRecoveryPlans,
  addRecoveryPlan,
  updateDoctorProfile,
  uploadDoctorPhoto
} from '../controller/doctorController.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.use(protect); // Protect all doctor routes

router.get('/dashboard', getDashboardData);
router.get('/patients', getPatients);
router.put('/patients/:id/condition', updatePatientCondition);

router.get('/appointments', getAppointments);
router.post('/appointments', scheduleFollowUp);
router.put('/appointments/:id/status', updateAppointmentStatus);

router.get('/prescriptions', getPrescriptions);
router.post('/prescriptions', addPrescription);

router.get('/recovery-plans', getRecoveryPlans);
router.post('/recovery-plans', addRecoveryPlan);

router.put('/profile', updateDoctorProfile);
router.post('/profile/photo', upload.single('photo'), uploadDoctorPhoto);

export default router;
