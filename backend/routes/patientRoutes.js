import express from 'express';
import { 
  updateProfile, 
  getDoctors, 
  getDoctorById,
  getAppointments, 
  getTodayAppointments,
  getHealthRecords 
} from '../controllers/patientController.js';
import { protect, isPatient } from '../middleware/auth.js';
import { uploadProfile } from '../middleware/upload.js';

const router = express.Router();

router.use(protect);
router.use(isPatient);

router.put('/profile', uploadProfile.single('profilePicture'), updateProfile);

router.get('/doctors', getDoctors);
router.get('/doctors/:id', getDoctorById);

router.get('/appointments', getAppointments);
router.get('/appointments/today', getTodayAppointments);

router.get('/health-records', getHealthRecords);

export default router;