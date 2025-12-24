import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { doctorAPI } from '../../services/api'
import { Calendar, Users, Clock, Award } from 'lucide-react'
import toast from 'react-hot-toast'

const DoctorDashboard = () => {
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
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Doctor Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome, Dr. {profile?.user?.name}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today's Appointments</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats.todayAppointments}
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
              <p className="text-sm text-gray-600">Total Patients</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats.totalPatients}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Appointments</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats.totalAppointments}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Profile Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="card p-6">
          <div className="flex flex-col items-center">
            <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center mb-4 overflow-hidden">
              {profile?.user?.profilePicture ? (
                <img
                  src={
                    profile.user.profilePicture.startsWith('/uploads')
                      ? `http://localhost:3000${profile.user.profilePicture}`
                      : profile.user.profilePicture
                  }
                  alt={profile.user.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-4xl font-bold text-gray-600">
                  {profile?.user?.name?.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <h3 className="font-bold text-gray-900 text-xl">Dr. {profile?.user?.name}</h3>
            <p className="text-blue-600 font-medium">{profile?.specialization}</p>
            <div className="flex items-center mt-2">
              <Award className="w-4 h-4 text-yellow-500 mr-1" />
              <span className="text-sm text-gray-600">
                {profile?.experience} years experience
              </span>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Consultation Fee:</span>
              <span className="font-medium">₹{profile?.consultationFee}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Rating:</span>
              <span className="font-medium">
                {profile?.rating?.toFixed(1)}/5 ({profile?.totalRatings} reviews)
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className={`font-medium ${profile?.isAvailable ? 'text-green-600' : 'text-red-600'
                }`}>
                {profile?.isAvailable ? 'Available' : 'Not Available'}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link to="/doctor/appointments" className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">View Appointments</h3>
                    <p className="text-sm text-gray-600 mt-1">Manage patient appointments</p>
                  </div>
                </div>
              </Link>

              <Link to="/doctor/patients" className="card p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">My Patients</h3>
                    <p className="text-sm text-gray-600 mt-1">View diagnosed patients</p>
                  </div>
                </div>
              </Link>
            </div>

            <div className="mt-6">
              <h3 className="font-medium text-gray-900 mb-4">Availability Schedule</h3>
              <div className="grid grid-cols-7 gap-2">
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
                    <div
                      key={key}
                      className={`text-center p-3 rounded-lg ${isAvailable
                        ? 'bg-green-100 text-green-800 border border-green-200'
                        : 'bg-gray-100 text-gray-600 border border-gray-200'
                        }`}
                    >
                      <div className="font-medium">{label}</div>
                      <div className="text-xs mt-1">
                        {isAvailable ? 'Available' : 'Not Available'}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboard