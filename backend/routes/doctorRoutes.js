import express from 'express';
import { 
  getDoctorProfile, 
  updateDoctorProfile,
  getDoctorAppointments,
  getDoctorPatients,
  getPatientHealthRecords 
} from '../controllers/doctorController.js';
import { protect, isDoctor } from '../middleware/auth.js';
import { uploadProfile } from '../middleware/upload.js';

const router = express.Router();

router.use(protect);
router.use(isDoctor);

router.get('/profile', getDoctorProfile);
router.put('/profile', uploadProfile.single('profilePicture'), updateDoctorProfile);
router.get('/appointments', getDoctorAppointments);
router.get('/patients', getDoctorPatients);
router.get('/health-records/:patientId', getPatientHealthRecords);

export default router;