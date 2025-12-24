import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { patientAPI, appointmentAPI } from '../../services/api'
import { 
  Calendar, 
  Users, 
  FileText, 
  Clock,
  ArrowRight,
  AlertCircle
} from 'lucide-react'
import toast from 'react-hot-toast'

const PatientDashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalAppointments: 0,
    todayAppointments: 0,
    upcomingAppointments: 0
  })
  const [loading, setLoading] = useState(true)
  const [upcomingAppointments, setUpcomingAppointments] = useState([])

const fetchDashboardData = async () => {
  try {
    setLoading(true)
    console.log('Fetching dashboard data...')
    
    const [appointmentsRes, todayRes] = await Promise.all([
      patientAPI.getAppointments(),
      patientAPI.getTodayAppointments()
    ])

    console.log('Appointments response:', appointmentsRes)
    console.log('Today appointments response:', todayRes)

    const appointments = appointmentsRes.data?.data || []
    const today = todayRes.data?.data || []
    
    const upcoming = appointments.filter(apt => {
      const appointmentDate = new Date(apt.date)
      const now = new Date()
      return appointmentDate > now && 
             ['pending', 'confirmed'].includes(apt.status)
    }).slice(0, 5)

    console.log('Calculated stats:', {
      total: appointments.length,
      today: today.length,
      upcoming: upcoming.length
    })

    setStats({
      totalAppointments: appointments.length,
      todayAppointments: today.length,
      upcomingAppointments: upcoming.length
    })
    setUpcomingAppointments(upcoming)
    
  } catch (error) {
    console.error('Dashboard fetch error:', error)
    console.error('Error response:', error.response)
    console.error('Error message:', error.message)
    
    if (error.response?.status === 401) {
      toast.error('Session expired. Please login again.')
    } else {
      toast.error(error.response?.data?.message || 'Failed to load dashboard data')
    }
  } finally {
    setLoading(false)
  }
}

  useEffect(() => {
    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, {user?.name}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Appointments</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats.totalAppointments}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today's Appointments</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats.todayAppointments}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Upcoming</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats.upcomingAppointments}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <AlertCircle className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Link to="/doctors" className="card p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Find Doctors</h3>
              <p className="text-sm text-gray-600 mt-1">Book appointments</p>
            </div>
          </div>
        </Link>

        <Link to="/book-appointment" className="card p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Book Appointment</h3>
              <p className="text-sm text-gray-600 mt-1">Schedule new visit</p>
            </div>
          </div>
        </Link>

        <Link to="/appointments" className="card p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">My Appointments</h3>
              <p className="text-sm text-gray-600 mt-1">View all appointments</p>
            </div>
          </div>
        </Link>

        <Link to="/health-records" className="card p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <FileText className="w-6 h-6 text-orange-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Health Records</h3>
              <p className="text-sm text-gray-600 mt-1">Upload/view documents</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Upcoming Appointments */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h2>
          <Link to="/appointments" className="text-blue-600 hover:underline text-sm font-medium flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {upcomingAppointments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No upcoming appointments</p>
        ) : (
          <div className="space-y-4">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment._id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-medium text-gray-900">
                    Dr. {appointment.doctor?.user?.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {appointment.doctor?.specialization}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">
                    {new Date(appointment.date).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-gray-600">{appointment.timeSlot}</p>
                </div>
                <div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    appointment.status === 'confirmed' 
                      ? 'bg-green-100 text-green-800'
                      : appointment.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {appointment.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default PatientDashboard