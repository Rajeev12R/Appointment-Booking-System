import User from '../models/User.js';
import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';
import HealthRecord from '../models/HealthRecord.js';

export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, address, dateOfBirth } = req.body;
    
    const updateFields = {};
    if (name) updateFields.name = name;
    if (phone) updateFields.phone = phone;
    if (address) updateFields.address = address;
    if (dateOfBirth) updateFields.dateOfBirth = dateOfBirth;
    
    if (req.file) {
      updateFields.profilePicture = `/uploads/profiles/${req.file.filename}`;
    }
    
    const user = await User.findByIdAndUpdate(
      req.user._id,
      updateFields,
      { new: true, runValidators: true }
    ).select('-password');
    
    res.json({
      success: true,
      data: user
    });
  } catch (error) {
    next(error);
  }
};

export const getDoctors = async (req, res, next) => {
  try {
    const { specialization, availability } = req.query;
    
    let filter = {};
    
    if (specialization) {
      filter.specialization = { $regex: specialization, $options: 'i' };
    }
    
    if (availability === 'today') {
      const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
      filter[`availability.${today}`] = true;
    }
    
    filter.isAvailable = true;
    
    const doctors = await Doctor.find(filter)
      .populate('user', 'name profilePicture')
      .select('-__v');
    
    res.json({
      success: true,
      count: doctors.length,
      data: doctors
    });
  } catch (error) {
    next(error);
  }
};

export const getDoctorById = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id)
      .populate('user', 'name profilePicture phone email')
      .select('-__v');
    
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }
    
    res.json({
      success: true,
      data: doctor
    });
  } catch (error) {
    next(error);
  }
};

export const getAppointments = async (req, res, next) => {
  try {
    const { status, date } = req.query;
    
    let filter = { patient: req.user._id };
    
    if (status) {
      filter.status = status;
    }
    
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      
      filter.date = {
        $gte: startDate,
        $lt: endDate
      };
    }
    
    const appointments = await Appointment.find(filter)
      .populate('doctor', 'specialization consultationFee')
      .populate({
        path: 'doctor',
        populate: {
          path: 'user',
          select: 'name profilePicture'
        }
      })
      .sort('-date')
      .select('-__v');
    
    res.json({
      success: true,
      count: appointments.length,
      data: appointments
    });
  } catch (error) {
    next(error);
  }
};

export const getTodayAppointments = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const appointments = await Appointment.find({
      patient: req.user._id,
      date: {
        $gte: today,
        $lt: tomorrow
      }
    })
    .populate('doctor', 'specialization consultationFee')
    .populate({
      path: 'doctor',
      populate: {
        path: 'user',
        select: 'name profilePicture'
      }
    })
    .sort('date')
    .select('-__v');
    
    res.json({
      success: true,
      count: appointments.length,
      data: appointments
    });
  } catch (error) {
    next(error);
  }
};

export const getHealthRecords = async (req, res, next) => {
  try {
    const { recordType } = req.query;
    
    let filter = { patient: req.user._id };
    
    if (recordType) {
      filter.recordType = recordType;
    }
    
    const records = await HealthRecord.find(filter)
      .populate('doctor', 'specialization')
      .populate({
        path: 'doctor',
        populate: {
          path: 'user',
          select: 'name'
        }
      })
      .sort('-date')
      .select('-__v');
    
    res.json({
      success: true,
      count: records.length,
      data: records
    });
  } catch (error) {
    next(error);
  }
};