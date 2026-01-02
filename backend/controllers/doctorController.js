import Appointment from '../models/Appointment.js';
import HealthRecord from '../models/HealthRecord.js';
import Doctor from '../models/Doctor.js';
import User from '../models/User.js';

export const getDoctorProfile = async (req, res) => {
  try {
    await req.doctor.populate('user', 'name email phone profilePicture');

    res.json({
      success: true,
      data: req.doctor
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export const updateDoctorProfile = async (req, res, next) => {
  try {
    const {
      name,
      phone,
      address,
      bio,
      consultationFee,
      experience,
      specialization,
      availability,
      workingHours,
    } = req.body;

    const userUpdate = {};
    if (name !== undefined) userUpdate.name = name;
    if (phone !== undefined) userUpdate.phone = phone;
    if (address !== undefined) userUpdate.address = address;

    if (req.file) {
      userUpdate.profilePicture = `/uploads/profiles/${req.file.filename}`;
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      userUpdate,
      { new: true, runValidators: true }
    ).select('-password');

    const doctorUpdate = {};
    if (bio !== undefined) doctorUpdate.bio = bio;
    if (consultationFee !== undefined) {
      doctorUpdate.consultationFee = parseFloat(consultationFee);
    }
    if (experience !== undefined) {
      doctorUpdate.experience = parseInt(experience);
    }
    if (specialization !== undefined) doctorUpdate.specialization = specialization;

    if (availability) {
      doctorUpdate.availability =
        typeof availability === 'string' ? JSON.parse(availability) : availability;
    }

    if (workingHours) {
      doctorUpdate.workingHours =
        typeof workingHours === 'string' ? JSON.parse(workingHours) : workingHours;
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      req.doctor._id,
      doctorUpdate,
      { new: true, runValidators: true }
    ).populate('user', 'name email phone profilePicture');

    res.json({
      success: true,
      data: updatedDoctor,
    });
  } catch (error) {
    next(error);
  }
};

export const getDoctorAppointments = async (req, res, next) => {
  try {
    const { status, date } = req.query;

    let filter = { doctor: req.doctor._id };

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
      .populate('patient', 'name phone email dateOfBirth')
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


export const getDoctorPatients = async (req, res, next) => {
  try {
    const appointments = await Appointment.find({
      doctor: req.doctor._id,
      status: 'completed',
      diagnosis: { $ne: '' },
      prescription: { $ne: '' }
    })
      .populate('patient', 'name phone email dateOfBirth')
      .select('patient date diagnosis prescription')
      .sort('-date');

    const patientMap = new Map();
    appointments.forEach(app => {
      if (!app.patient) return;

      if (!patientMap.has(app.patient._id.toString())) {
        patientMap.set(app.patient._id.toString(), {
          ...app.patient._doc,
          lastVisit: app.date,
          lastDiagnosis: app.diagnosis,
          lastPrescription: app.prescription
        });
      }
    });

    const patients = Array.from(patientMap.values());

    res.json({
      success: true,
      count: patients.length,
      data: patients
    });
  } catch (error) {
    next(error);
  }
};

export const getPatientHealthRecords = async (req, res, next) => {
  try {
    const { patientId } = req.params;

    const hasDiagnosed = await Appointment.findOne({
      doctor: req.doctor._id,
      patient: patientId,
      status: 'completed',
      diagnosis: { $ne: '' },
      prescription: { $ne: '' }
    });

    if (!hasDiagnosed) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this patient\'s records'
      });
    }

    const records = await HealthRecord.find({ patient: patientId })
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