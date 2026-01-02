import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { patientAPI } from '../../services/api'
import {
  Calendar,
  Users,
  FileText,
  Clock,
  ArrowRight,
  AlertCircle,
  Activity,
  Plus,
  Search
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
      const [appointmentsRes, todayRes] = await Promise.all([
        patientAPI.getAppointments(),
        patientAPI.getTodayAppointments()
      ])

      const appointments = appointmentsRes.data?.data || []
      const today = todayRes.data?.data || []

      const upcoming = appointments.filter(apt => {
        const appointmentDate = new Date(apt.date)
        const now = new Date()
        return appointmentDate > now &&
          ['pending', 'confirmed'].includes(apt.status)
      }).slice(0, 5)

      setStats({
        totalAppointments: appointments.length,
        todayAppointments: today.length,
        upcomingAppointments: upcoming.length
      })
      setUpcomingAppointments(upcoming)

    } catch (error) {
      console.error('Dashboard fetch error:', error)
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.')
      } else {
        toast.error('Failed to load dashboard data')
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
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 shadow-xl shadow-blue-500/20">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Hello, {user?.name.split(' ')[0]}!
            </h1>
            <p className="text-blue-100 text-lg">
              Empower your health journey today.
            </p>
          </div>
          <Link
            to="/book-appointment"
            className="px-6 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg shadow-black/10 flex items-center group"
          >
            <Plus className="w-5 h-5 mr-2" />
            Book New Appointment
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            label: 'Total Appointments',
            value: stats.totalAppointments,
            icon: Calendar,
            color: 'blue',
            bg: 'bg-blue-50',
            text: 'text-blue-600'
          },
          {
            label: "Today's Schedule",
            value: stats.todayAppointments,
            icon: Clock,
            color: 'green',
            bg: 'bg-green-50',
            text: 'text-green-600'
          },
          {
            label: 'Upcoming Visits',
            value: stats.upcomingAppointments,
            icon: AlertCircle,
            color: 'purple',
            bg: 'bg-purple-50',
            text: 'text-purple-600'
          }
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 ${stat.bg} rounded-xl`}>
                <stat.icon className={`w-6 h-6 ${stat.text}`} />
              </div>
              {/* Optional Trend Indicator could go here */}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <h3 className="text-3xl font-bold text-slate-900 mt-1">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Appointments List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Upcoming Appointments</h2>
            <Link to="/appointments" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center">
              View all <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {upcomingAppointments.length === 0 ? (
              <div className="p-8 text-center">
                <div className="mx-auto w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                  <Calendar className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-medium text-slate-900">No appointments scheduled</h3>
                <p className="text-slate-500 mt-1">Book your first appointment to get started.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment._id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                        {appointment.doctor?.user?.name?.charAt(0) || 'D'}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">Dr. {appointment.doctor?.user?.name}</h4>
                        <p className="text-sm text-slate-500">{appointment.doctor?.specialization}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="font-medium text-slate-900">{new Date(appointment.date).toLocaleDateString()}</p>
                        <p className="text-sm text-slate-500">{appointment.timeSlot}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${appointment.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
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

        {/* Quick Actions Grid */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link to="/doctors" className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all text-center group">
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform text-blue-600">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900">Find Doctors</h3>
            </Link>

            <Link to="/appointments" className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-purple-200 hover:shadow-lg hover:shadow-purple-500/5 transition-all text-center group">
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform text-purple-600">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900">Appointments</h3>
            </Link>

            <Link to="/health-records" className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/5 transition-all text-center group">
              <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform text-orange-600">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900">Records</h3>
            </Link>

            <Link to="/profile" className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/5 transition-all text-center group">
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform text-indigo-600">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900">Profile</h3>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PatientDashboard