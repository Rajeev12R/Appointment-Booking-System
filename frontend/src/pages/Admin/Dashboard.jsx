import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { adminAPI } from '../../services/api'
import { Users, Stethoscope, Calendar, TrendingUp } from 'lucide-react'
import toast from 'react-hot-toast'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalDoctors: 0,
    totalPatients: 0,
    totalAppointments: 0,
    todaysAppointments: 0
  })
  const [appointmentsByStatus, setAppointmentsByStatus] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const response = await adminAPI.getStats()
      const data = response.data.data

      setStats({
        totalDoctors: data.totalDoctors || 0,
        totalPatients: data.totalPatients || 0,
        totalAppointments: data.totalAppointments || 0,
        todaysAppointments: data.todaysAppointments || 0
      })

      setAppointmentsByStatus(data.appointmentsByStatus || [])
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
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">System Overview & Statistics</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Doctors</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats.totalDoctors}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <Stethoscope className="w-6 h-6 text-blue-600" />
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
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Today's Appointments</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">
                {stats.todaysAppointments}
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Appointments by Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Appointments by Status</h2>
            {appointmentsByStatus.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No appointment data available</p>
            ) : (
              <div className="space-y-4">
                {appointmentsByStatus.map((item) => (
                  <div key={item._id} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full mr-3 ${item._id === 'confirmed' ? 'bg-green-500' :
                          item._id === 'pending' ? 'bg-yellow-500' :
                            item._id === 'completed' ? 'bg-blue-500' :
                              item._id === 'cancelled' ? 'bg-red-500' : 'bg-gray-500'
                        }`} />
                      <span className="font-medium text-gray-900 capitalize">{item._id}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span className="text-gray-900 font-bold">{item.count}</span>
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-full rounded-full ${item._id === 'confirmed' ? 'bg-green-500' :
                              item._id === 'pending' ? 'bg-yellow-500' :
                                item._id === 'completed' ? 'bg-blue-500' :
                                  item._id === 'cancelled' ? 'bg-red-500' : 'bg-gray-500'
                            }`}
                          style={{
                            width: `${(item.count / stats.totalAppointments) * 100}%`
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h2>
            <div className="space-y-4">
              <Link
                to="/admin/add-doctor"
                className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
              >
                <h3 className="font-medium text-gray-900">Add New Doctor</h3>
                <p className="text-sm text-gray-600 mt-1">Register a new doctor to the system</p>
              </Link>
              <Link
                to="/admin/doctors"
                className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
              >
                <h3 className="font-medium text-gray-900">Manage Doctors</h3>
                <p className="text-sm text-gray-600 mt-1">View and edit doctor profiles</p>
              </Link>
              <Link
                to="/admin/appointments"
                className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
              >
                <h3 className="font-medium text-gray-900">View All Appointments</h3>
                <p className="text-sm text-gray-600 mt-1">Monitor all system appointments</p>
              </Link>
              <Link
                to="/admin/users"
                className="block p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
              >
                <h3 className="font-medium text-gray-900">Manage Users</h3>
                <p className="text-sm text-gray-600 mt-1">View all patients and admins</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard