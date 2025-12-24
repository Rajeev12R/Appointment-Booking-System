import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
// Do NOT hard-redirect on 401 here, to avoid redirect/refresh loops.
// Let callers (AuthContext, ProtectedRoute) handle unauthorized cases.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error)
  }
)

export default api

// Patient APIs
export const patientAPI = {
  getDoctors: (params) => api.get('/patients/doctors', { params }),
  getDoctorById: (id) => api.get(`/patients/doctors/${id}`),
  getAppointments: (params) => api.get('/patients/appointments', { params }),
  getTodayAppointments: () => api.get('/patients/appointments/today'),
  getHealthRecords: (params) => api.get('/patients/health-records', { params }),
}

// Appointment APIs
export const appointmentAPI = {
  bookAppointment: (data) => api.post('/appointments', data),
  getAppointment: (id) => api.get(`/appointments/${id}`),
  cancelAppointment: (id) => api.put(`/appointments/${id}/cancel`),
  updateStatus: (id, data) => api.put(`/appointments/${id}/status`, data),
}

// Doctor APIs
export const doctorAPI = {
  getProfile: () => api.get('/doctors/profile'),
  updateProfile: (data) => {
    const formData = data instanceof FormData ? data : (() => {
      const fd = new FormData()
      Object.keys(data).forEach(key => {
        if (data[key] !== undefined) fd.append(key, data[key])
      })
      return fd
    })()

    return api.put('/doctors/profile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },
  getAppointments: (params) => api.get('/doctors/appointments', { params }),
  getPatients: () => api.get('/doctors/patients'),
  getPatientRecords: (patientId) => api.get(`/doctors/health-records/${patientId}`),
}

// Admin APIs
export const adminAPI = {
  addDoctor: (data) => api.post('/admin/doctors', data),
  getDoctors: () => api.get('/admin/doctors'),
  updateDoctor: (id, data) => api.put(`/admin/doctors/${id}`, data),
  deleteDoctor: (id) => api.delete(`/admin/doctors/${id}`),
  getStats: () => api.get('/admin/stats'),
  getAllAppointments: (params) => api.get('/admin/appointments', { params }),
  getAllUsers: (params) => api.get('/admin/users', { params }),
  updateUser: (id, data) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
}

// Health Record APIs
export const healthRecordAPI = {
  uploadRecord: (data) => {
    // Allow caller to pass either a plain object or an existing FormData
    const formData = data instanceof FormData ? data : (() => {
      const fd = new FormData()
      Object.keys(data).forEach(key => {
        if (data[key] !== undefined) fd.append(key, data[key])
      })
      return fd
    })()

    return api.post('/health-records', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },
  deleteRecord: (id) => api.delete(`/health-records/${id}`),
}