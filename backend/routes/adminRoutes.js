import express from 'express';
import {
  addDoctor,
  updateDoctor,
  deleteDoctor,
  getAllDoctors,
  getDashboardStats,
  getAllAppointments,
  getAllUsers,
  updateUser,
  deleteUser
} from '../controllers/adminController.js';
import { protect, isAdmin } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(isAdmin);

router.post('/doctors', addDoctor);
router.get('/doctors', getAllDoctors);
router.put('/doctors/:id', updateDoctor);
router.delete('/doctors/:id', deleteDoctor);

router.get('/stats', getDashboardStats);

router.get('/appointments', getAllAppointments);
router.get('/users', getAllUsers);
router.put('/users/:id', updateUser);
router.delete('/users/:id', deleteUser);

export default router;