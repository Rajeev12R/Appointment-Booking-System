import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { doctorAPI } from '../../services/api'
import { useAuth } from '../../hooks/useAuth'
import { Calendar, Users, Clock, Award, Activity, ArrowRight, Star } from 'lucide-react'
import toast from 'react-hot-toast'

const DoctorDashboard = () => {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [stats, setStats] = useState({
    totalAppointments: 0,
    todayAppointments: 0,
    totalPatients: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const [profileRes, appointmentsRes, patientsRes] = await Promise.all([
        doctorAPI.getProfile(),
        doctorAPI.getAppointments(),
        doctorAPI.getPatients()
      ])

      setProfile(profileRes.data.data)

      const today = new Date().toISOString().split('T')[0]
      const todayAppointments = appointmentsRes.data.data.filter(apt =>
        apt.date.includes(today)
      ).length

      setStats({
        totalAppointments: appointmentsRes.data.data.length,
        todayAppointments,
        totalPatients: patientsRes.data.data.length
      })
    } catch (error) {
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Welcome & Stats Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Welcome Card */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 shadow-xl shadow-blue-500/20 text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>

          <div className="relative z-10 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Welcome back, {profile?.user?.name || user?.name}</h1>
              <p className="text-blue-100 text-lg">You have {stats.todayAppointments} appointments scheduled for today.</p>

              <div className="flex gap-4 mt-8">
                <Link
                  to="/doctor/appointments"
                  className="px-6 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-lg shadow-black/10 flex items-center group"
                >
                  View Schedule
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="w-24 h-24 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                <Activity className="w-12 h-12 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Profile Snapshot */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-blue-50 p-1 mb-4">
            <div className="w-full h-full rounded-full bg-white overflow-hidden flex items-center justify-center">
              {(profile?.user?.profilePicture || user?.profilePicture) ? (
                <img
                  src={(profile?.user?.profilePicture || user?.profilePicture).startsWith('/uploads')
                    ? `http://localhost:3000${profile?.user?.profilePicture || user?.profilePicture}`
                    : (profile?.user?.profilePicture || user?.profilePicture)
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-2xl font-bold text-blue-600">{(profile?.user?.name || user?.name)?.charAt(0)}</span>
              )}
            </div>
          </div>
          <h3 className="font-bold text-slate-900 text-lg">Dr. {profile?.user?.name || user?.name}</h3>
          <p className="text-blue-600 font-medium text-sm">{profile?.specialization}</p>

          <div className="flex items-center gap-1 mt-3 bg-yellow-50 px-3 py-1 rounded-full border border-yellow-100">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span className="font-bold text-slate-900 text-sm">{profile?.rating?.toFixed(1)}</span>
          </div>

          <div className={`mt-4 w-full py-2 rounded-xl text-xs font-bold uppercase tracking-wider ${profile?.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
            {profile?.isAvailable ? 'Available' : 'Unavailable'}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Today's Appointments", value: stats.todayAppointments, icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total Patients', value: stats.totalPatients, icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Total Appointments', value: stats.totalAppointments, icon: Clock, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-900">{stat.value}</h3>
              <p className="text-slate-500 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-slate-900">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link to="/doctor/appointments" className="group bg-white p-6 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Manage Appointments</h3>
                  <p className="text-sm text-slate-500">View and update schedule</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
            </Link>

            <Link to="/doctor/patients" className="group bg-white p-6 rounded-2xl border border-slate-100 hover:border-green-200 hover:shadow-lg hover:shadow-green-500/5 transition-all flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Patient Records</h3>
                  <p className="text-sm text-slate-500">Access medical history</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>

        {/* Availability Schedule */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-fit">
          <h3 className="font-bold text-slate-900 mb-4">This Week's Availability</h3>
          <div className="space-y-3">
            {[
              { label: 'Mon', key: 'monday' },
              { label: 'Tue', key: 'tuesday' },
              { label: 'Wed', key: 'wednesday' },
              { label: 'Thu', key: 'thursday' },
              { label: 'Fri', key: 'friday' },
              { label: 'Sat', key: 'saturday' },
              { label: 'Sun', key: 'sunday' },
            ].map(({ label, key }) => {
              const isAvailable = profile?.availability?.[key]
              return (
                <div key={key} className="flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg transition-colors">
                  <span className="font-medium text-slate-700 w-12">{label}</span>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${isAvailable ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                    {isAvailable ? 'Available' : 'Off'}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboard