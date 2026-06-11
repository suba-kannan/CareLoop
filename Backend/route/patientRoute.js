import express from 'express';
const router = express.Router();
import { 
  getDashboardData,
  getAppointments,
  bookAppointment,
  getHealthVault,
  getRecoveryPlans,
  addMindSpaceLog,
  getDoctors,
  cancelAppointment,
  updatePatientProfile,
  uploadPatientPhoto,
  addFamilyMember,
  getDoctorsAccess,
  toggleDoctorAccess
} from '../controller/patientController.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

router.use(protect); // Protect all routes

router.get('/dashboard', getDashboardData);
router.get('/appointments', getAppointments);
router.post('/appointments', bookAppointment);
router.put('/appointments/:id/cancel', cancelAppointment);
router.get('/healthvault', getHealthVault);
router.get('/recovery-plans', getRecoveryPlans);
router.post('/mindspace', addMindSpaceLog);
router.get('/doctors', getDoctors);

router.put('/profile', updatePatientProfile);
router.post('/profile/photo', upload.single('photo'), uploadPatientPhoto);
router.post('/family', addFamilyMember);
router.get('/access', getDoctorsAccess);
router.post('/access/toggle', toggleDoctorAccess);

export default router;
