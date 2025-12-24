import Appointment from '../models/Appointment.js';
import Doctor from '../models/Doctor.js';
import User from '../models/User.js';


export const bookAppointment = async (req, res, next) => {
  try {
    const { doctorId, date, timeSlot, symptoms, notes } = req.body;
    
    if (!doctorId || !date || !timeSlot || !symptoms) {
      return res.status(400).json({
        success: false,
        message: 'Please provide doctorId, date, timeSlot and symptoms'
      });
    }
    
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }
    
    if (!doctor.isAvailable) {
      return res.status(400).json({
        success: false,
        message: 'Doctor is not available for appointments'
      });
    }
    
    const existingAppointment = await Appointment.findOne({
      doctor: doctorId,
      date: new Date(date),
      timeSlot,
      status: { $in: ['pending', 'confirmed'] }
    });
    
    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: 'Time slot is already booked'
      });
    }
    
    const appointment = await Appointment.create({
      patient: req.user._id,
      doctor: doctorId,
      date: new Date(date),
      timeSlot,
      symptoms,
      notes: notes || ''
    });
    
    await appointment.populate({
      path: 'doctor',
      select: 'specialization consultationFee',
      populate: {
        path: 'user',
        select: 'name profilePicture'
      }
    });
    
    res.status(201).json({
      success: true,
      data: appointment
    });
  } catch (error) {
    next(error);
  }
};

export const updateAppointmentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const { id } = req.params;
    
    const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }
    
    const appointment = await Appointment.findById(id);
    
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }
    
    if (appointment.doctor.toString() !== req.doctor._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this appointment'
      });
    }
    
    appointment.status = status;
    
    if (req.body.diagnosis) {
      appointment.diagnosis = req.body.diagnosis;
    }
    
    if (req.body.prescription) {
      appointment.prescription = req.body.prescription;
    }
    
    if (req.body.notes) {
      appointment.notes = req.body.notes;
    }
    
    await appointment.save();
    
    res.json({
      success: true,
      data: appointment
    });
  } catch (error) {
    next(error);
  }
};


export const cancelAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }
    
    if (appointment.patient.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this appointment'
      });
    }
    
    if (!['pending', 'confirmed'].includes(appointment.status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot cancel an appointment with status: ${appointment.status}`
      });
    }
    
    appointment.status = 'cancelled';
    await appointment.save();
    
    res.json({
      success: true,
      data: appointment
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get appointment by ID
// @route   GET /api/appointments/:id
export const getAppointmentById = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('patient', 'name phone email')
      .populate({
        path: 'doctor',
        select: 'specialization consultationFee',
        populate: {
          path: 'user',
          select: 'name profilePicture phone email'
        }
      })
      .select('-__v');
    
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }
    
    // Authorization check
    const isPatient = appointment.patient._id.toString() === req.user._id.toString();
    const isDoctor = req.doctor && appointment.doctor._id.toString() === req.doctor._id.toString();
    const isAdmin = req.user.role === 'admin';
    
    if (!isPatient && !isDoctor && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this appointment'
      });
    }
    
    res.json({
      success: true,
      data: appointment
    });
  } catch (error) {
    next(error);
  }
};