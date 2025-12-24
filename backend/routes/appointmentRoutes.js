import express from 'express';
import { 
  bookAppointment, 
  updateAppointmentStatus, 
  cancelAppointment,
  getAppointmentById 
} from '../controllers/appointmentController.js';
import { protect, isPatient, isDoctor } from '../middleware/auth.js';

const router = express.Router();


router.use(protect);

router.post('/', isPatient, bookAppointment);
router.put('/:id/cancel', isPatient, cancelAppointment);

router.put('/:id/status', isDoctor, updateAppointmentStatus);

router.get('/:id', getAppointmentById);

export default router;