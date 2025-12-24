// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me'
  },
  PATIENT: {
    PROFILE: '/api/patients/profile',
    DOCTORS: '/api/patients/doctors',
    APPOINTMENTS: '/api/patients/appointments',
    TODAY_APPOINTMENTS: '/api/patients/appointments/today',
    HEALTH_RECORDS: '/api/patients/health-records'
  },
  DOCTOR: {
    PROFILE: '/api/doctors/profile',
    APPOINTMENTS: '/api/doctors/appointments',
    PATIENTS: '/api/doctors/patients',
    PATIENT_RECORDS: '/api/doctors/health-records'
  },
  ADMIN: {
    DOCTORS: '/api/admin/doctors',
    STATS: '/api/admin/stats',
    APPOINTMENTS: '/api/admin/appointments',
    USERS: '/api/admin/users'
  },
  APPOINTMENTS: '/api/appointments',
  HEALTH_RECORDS: '/api/health-records'
}

// Role-based navigation
export const NAVIGATION = {
  PATIENT: [
    { path: '/dashboard', label: 'Dashboard', icon: 'Home' },
    { path: '/profile', label: 'Profile', icon: 'User' },
    { path: '/doctors', label: 'Doctors', icon: 'Users' },
    { path: '/book-appointment', label: 'Book Appointment', icon: 'CalendarPlus' },
    { path: '/appointments', label: 'My Appointments', icon: 'Calendar' },
    { path: '/today-appointments', label: "Today's Appointments", icon: 'CalendarClock' },
    { path: '/health-records', label: 'Health Records', icon: 'FileText' }
  ],
  DOCTOR: [
    { path: '/doctor/dashboard', label: 'Dashboard', icon: 'Home' },
    { path: '/doctor/appointments', label: 'Appointments', icon: 'Calendar' },
    { path: '/doctor/patients', label: 'Patients', icon: 'Users' }
  ],
  ADMIN: [
    { path: '/admin/dashboard', label: 'Dashboard', icon: 'Home' },
    { path: '/admin/doctors', label: 'Doctors', icon: 'Stethoscope' },
    { path: '/admin/add-doctor', label: 'Add Doctor', icon: 'UserPlus' },
    { path: '/admin/appointments', label: 'Appointments', icon: 'Calendar' },
    { path: '/admin/users', label: 'Users', icon: 'Users' }
  ]
}

// Appointment status options
export const APPOINTMENT_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  CANCELLED: 'cancelled',
  COMPLETED: 'completed'
}

// Health record types
export const HEALTH_RECORD_TYPES = {
  PRESCRIPTION: 'prescription',
  LAB_REPORT: 'lab_report',
  DIAGNOSIS: 'diagnosis',
  OTHER: 'other'
}

// Specializations for doctors
export const SPECIALIZATIONS = [
  'General Physician',
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Pediatrics',
  'Dermatology',
  'Ophthalmology',
  'ENT',
  'Dentistry',
  'Psychiatry',
  'Gynecology',
  'Urology',
  'Endocrinology',
  'Gastroenterology',
  'Oncology',
  'Rheumatology',
  'Pulmonology',
  'Nephrology'
]

// Days of the week
export const DAYS = [
  { key: 'monday', label: 'Monday' },
  { key: 'tuesday', label: 'Tuesday' },
  { key: 'wednesday', label: 'Wednesday' },
  { key: 'thursday', label: 'Thursday' },
  { key: 'friday', label: 'Friday' },
  { key: 'saturday', label: 'Saturday' },
  { key: 'sunday', label: 'Sunday' }
]

// Time slots for appointments
export const TIME_SLOTS = [
  '09:00 AM', '09:30 AM',
  '10:00 AM', '10:30 AM',
  '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM',
  '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM',
  '05:00 PM', '05:30 PM'
]