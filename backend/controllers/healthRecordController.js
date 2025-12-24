import HealthRecord from '../models/HealthRecord.js';
import Appointment from '../models/Appointment.js';


export const uploadHealthRecord = async (req, res, next) => {
  try {
    const { title, description, recordType, tags, appointmentId } = req.body;
    
    if (!title || !recordType) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title and recordType'
      });
    }
    
    const healthRecord = await HealthRecord.create({
      patient: req.user._id,
      title,
      description: description || '',
      recordType,
      tags: tags ? tags.split(',') : [],
      appointment: appointmentId || null,
      fileUrl: req.file ? `/uploads/documents/${req.file.filename}` : ''
    });
    
    res.status(201).json({
      success: true,
      data: healthRecord
    });
  } catch (error) {
    next(error);
  }
};

export const deleteHealthRecord = async (req, res, next) => {
  try {
    const record = await HealthRecord.findById(req.params.id);
    
    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Health record not found'
      });
    }
    
    if (record.patient.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this record'
      });
    }
    
    await HealthRecord.findByIdAndDelete(req.params.id);
    
    res.json({
      success: true,
      message: 'Health record deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};