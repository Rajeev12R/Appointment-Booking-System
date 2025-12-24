import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/Common/ProtectedRoute'
import Layout from './components/Layout/Layout'
// Import all pages
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'
import PatientDashboard from './pages/Patient/Dashboard'
import Profile from './pages/Patient/Profile'
import Doctors from './pages/Patient/Doctors'
import BookAppointment from './pages/Patient/BookAppointment'
import Appointments from './pages/Patient/Appointments'
import TodayAppointments from './pages/Patient/TodayAppointments'
import HealthRecords from './pages/Patient/HealthRecords'
import DoctorDashboard from './pages/Doctor/Dashboard'
import DoctorAppointments from './pages/Doctor/Appointments'
import PatientRecords from './pages/Doctor/PatientRecords'
import DoctorProfile from './pages/Doctor/Profile'
import AdminDashboard from './pages/Admin/Dashboard'
import AdminDoctors from './pages/Admin/Doctors'
import AddDoctor from './pages/Admin/AddDoctor'
import EditDoctor from './pages/Admin/EditDoctor'
import AdminUsers from './pages/Admin/Users'
import AdminAppointments from './pages/Admin/Appointments'

function App() {
  return (
    <Router>
      <AuthProvider>
        <Toaster position="top-right" />
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Patient Routes */}
          <Route path="/" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <Layout><PatientDashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <Layout><PatientDashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <Layout><Profile /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/doctors" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <Layout><Doctors /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/book-appointment" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <Layout><BookAppointment /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/appointments" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <Layout><Appointments /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/today-appointments" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <Layout><TodayAppointments /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/health-records" element={
            <ProtectedRoute allowedRoles={['patient']}>
              <Layout><HealthRecords /></Layout>
            </ProtectedRoute>
          } />

          {/* Doctor Routes */}
          <Route path="/doctor/dashboard" element={
            <ProtectedRoute allowedRoles={['doctor']}>
              <Layout><DoctorDashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/doctor/appointments" element={
            <ProtectedRoute allowedRoles={['doctor']}>
              <Layout><DoctorAppointments /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/doctor/patients" element={
            <ProtectedRoute allowedRoles={['doctor']}>
              <Layout><PatientRecords /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/doctor/profile" element={
            <ProtectedRoute allowedRoles={['doctor']}>
              <Layout><DoctorProfile /></Layout>
            </ProtectedRoute>
          } />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout><AdminDashboard /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/doctors" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout><AdminDoctors /></Layout>
            </ProtectedRoute>
          } />
          {/* Alias route so 'View Details' in AdminDoctors works */}
          <Route path="/admin/doctors/:id" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout><EditDoctor /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/add-doctor" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout><AddDoctor /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/edit-doctor/:id" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout><EditDoctor /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/appointments" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout><AdminAppointments /></Layout>
            </ProtectedRoute>
          } />
          <Route path="/admin/users" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <Layout><AdminUsers /></Layout>
            </ProtectedRoute>
          } />

          {/* Catch all - redirect to login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  )
}

export default App