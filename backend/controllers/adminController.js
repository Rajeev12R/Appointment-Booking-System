import User from '../models/User.js';
import Doctor from '../models/Doctor.js';
import Appointment from '../models/Appointment.js';

export const addDoctor = async (req, res, next) => {
  try {
    const {
      name, email, password, phone, specialization,
      qualifications, experience, consultationFee,
      availability, workingHours, bio
    } = req.body;

    let qualificationsArray = [];
    if (Array.isArray(qualifications)) {
      qualificationsArray = qualifications;
    } else if (typeof qualifications === 'string' && qualifications.trim()) {
      qualificationsArray = qualifications
        .split(',')
        .map(q => q.trim())
        .filter(Boolean);
    }

    const availabilityValue =
      typeof availability === 'string'
        ? JSON.parse(availability)
        : availability || {};

    const workingHoursValue =
      typeof workingHours === 'string'
        ? JSON.parse(workingHours)
        : workingHours || { start: '09:00', end: '17:00' };

    const user = await User.create({
      name,
      email,
      password,
      phone,
      role: 'doctor'
    });

    const doctor = await Doctor.create({
      user: user._id,
      specialization,
      qualifications: qualificationsArray,
      experience: parseInt(experience),
      consultationFee: parseFloat(consultationFee),
      availability: availabilityValue,
      workingHours: workingHoursValue,
      bio: bio || ''
    });

    await doctor.populate('user', 'name email phone');

    res.status(201).json({
      success: true,
      data: doctor
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update doctor
// @route   PUT /api/admin/doctors/:id
export const updateDoctor = async (req, res, next) => {
  try {
    const {
      specialization, qualifications, experience,
      consultationFee, availability, workingHours,
      bio, isAvailable
    } = req.body;

    const updateFields = {};

    if (specialization) updateFields.specialization = specialization;

    if (qualifications !== undefined) {
      if (Array.isArray(qualifications)) {
        updateFields.qualifications = qualifications;
      } else if (typeof qualifications === 'string' && qualifications.trim()) {
        updateFields.qualifications = qualifications
          .split(',')
          .map(q => q.trim())
          .filter(Boolean);
      } else {
        updateFields.qualifications = [];
      }
    }
    if (experience) updateFields.experience = parseInt(experience);
    if (consultationFee) updateFields.consultationFee = parseFloat(consultationFee);

    if (availability) {
      updateFields.availability =
        typeof availability === 'string' ? JSON.parse(availability) : availability;
    }

    if (workingHours) {
      updateFields.workingHours =
        typeof workingHours === 'string' ? JSON.parse(workingHours) : workingHours;
    }
    if (bio !== undefined) updateFields.bio = bio;
    if (isAvailable !== undefined) updateFields.isAvailable = isAvailable;

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true, runValidators: true }
    ).populate('user', 'name email phone');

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

export const deleteDoctor = async (req, res, next) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    await User.findByIdAndDelete(doctor.user);

    await Doctor.findByIdAndDelete(req.params.id);


    res.json({
      success: true,
      message: 'Doctor deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all doctors (admin view)
// @route   GET /api/admin/doctors
export const getAllDoctors = async (req, res, next) => {
  try {
    const doctors = await Doctor.find()
      .populate('user', 'name email phone profilePicture')
      .sort('-createdAt')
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


export const getDashboardStats = async (req, res, next) => {
  try {
    const totalDoctors = await Doctor.countDocuments();
    const totalPatients = await User.countDocuments({ role: 'patient' });
    const totalAppointments = await Appointment.countDocuments();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todaysAppointments = await Appointment.countDocuments({
      date: { $gte: today, $lt: tomorrow }
    });

    const appointmentsByStatus = await Appointment.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const recentAppointments = await Appointment.find()
      .populate('patient', 'name')
      .populate({
        path: 'doctor',
        populate: {
          path: 'user',
          select: 'name'
        }
      })
      .sort('-createdAt')
      .limit(10)
      .select('-__v');

    res.json({
      success: true,
      data: {
        totalDoctors,
        totalPatients,
        totalAppointments,
        todaysAppointments,
        appointmentsByStatus,
        recentAppointments
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getAllAppointments = async (req, res, next) => {
  try {
    const { status, date, doctorId } = req.query;

    let filter = {};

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

    if (doctorId) {
      filter.doctor = doctorId;
    }

    const appointments = await Appointment.find(filter)
      .populate('patient', 'name phone email')
      .populate({
        path: 'doctor',
        select: 'specialization',
        populate: {
          path: 'user',
          select: 'name'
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

export const getAllUsers = async (req, res, next) => {
  try {
    const { role } = req.query;

    let filter = {};

    if (role) {
      filter.role = role;
    }

    const users = await User.find(filter)
      .select('-password -__v')
      .sort('-createdAt');

    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    next(error);
  }
};


export const updateUser = async (req, res, next) => {
  try {
    const { name, phone, address, role, isActive } = req.body;

    const updateFields = {};

    if (name !== undefined) updateFields.name = name;
    if (phone !== undefined) updateFields.phone = phone;
    if (address !== undefined) updateFields.address = address;
    if (isActive !== undefined) updateFields.isActive = isActive;

    if (role !== undefined) {
      const allowedRoles = ['patient', 'doctor', 'admin'];
      if (!allowedRoles.includes(role)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid role',
        });
      }
      updateFields.role = role;
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true, runValidators: true }
    ).select('-password -__v');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    const doctor = await Doctor.findOne({ user: user._id });
    if (doctor) {
      await Doctor.findByIdAndDelete(doctor._id);
    }

    await User.findByIdAndDelete(user._id);

    res.json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};