import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  date: {
    type: Date,
    required: [true, 'Please provide appointment date']
  },
  timeSlot: {
    type: String,
    required: [true, 'Please provide time slot']
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending'
  },
  symptoms: {
    type: String,
    required: [true, 'Please describe symptoms']
  },
  notes: {
    type: String,
    default: ''
  },
  prescription: {
    type: String,
    default: ''
  },
  diagnosis: {
    type: String,
    default: ''
  },
  isPaid: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});


appointmentSchema.index({ patient: 1, date: 1 });
appointmentSchema.index({ doctor: 1, date: 1 });
appointmentSchema.index({ status: 1 });

const Appointment = mongoose.model('Appointment', appointmentSchema);
export default Appointment;