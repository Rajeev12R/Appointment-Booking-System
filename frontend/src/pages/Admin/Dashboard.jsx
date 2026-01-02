import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { adminAPI } from '../../services/api'
import { Users, Stethoscope, Calendar, TrendingUp, ArrowRight, Activity, Shield, PieChart as PieIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'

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
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500 mt-2">System overview and management</p>
        </div>
        <div className="text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-slate-100 text-slate-600 font-medium">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Doctors', value: stats.totalDoctors, icon: Stethoscope, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
          { label: 'Total Patients', value: stats.totalPatients, icon: Users, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
          { label: 'Total Appointments', value: stats.totalAppointments, icon: Calendar, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
          { label: "Today's Appointments", value: stats.todaysAppointments, icon: Activity, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100' },
        ].map((stat, index) => (
          <div key={index} className={`group bg-white p-6 rounded-2xl border ${stat.border} shadow-sm hover:shadow-lg transition-all`}>
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6" />
              </div>
              {index === 3 && (
                <span className="flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
                </span>
              )}
            </div>
            <div>
              <h3 className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</h3>
              <p className="text-slate-500 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Appointments Chart */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 h-full">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <PieIcon className="w-5 h-5 text-slate-400" />
                Appointment Distribution
              </h2>
            </div>

            {appointmentsByStatus.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-slate-400">
                <PieIcon className="w-16 h-16 mb-4 opacity-20" />
                <p>No appointment data available</p>
              </div>
            ) : (
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={appointmentsByStatus}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="count"
                      nameKey="_id"
                      cornerRadius={5}
                    >
                      {appointmentsByStatus.map((entry, index) => {
                        let color = '#94a3b8' // default slate
                        switch (entry._id) {
                          case 'confirmed': color = '#22c55e'; break // green
                          case 'pending': color = '#eab308'; break   // yellow/amber
                          case 'completed': color = '#3b82f6'; break // blue
                          case 'cancelled': color = '#ef4444'; break // red
                        }
                        return <Cell key={`cell-${index}`} fill={color} strokeWidth={0} />
                      })}
                    </Pie>
                    <Tooltip
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      formatter={(value, name) => [value, name.charAt(0).toUpperCase() + name.slice(1)]}
                    />
                    <Legend
                      wrapperStyle={{ paddingTop: '20px' }}
                      formatter={(value) => <span className="text-slate-600 font-medium ml-1">{value.charAt(0).toUpperCase() + value.slice(1)}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 h-full">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h2>
            <div className="space-y-4">
              <Link
                to="/admin/add-doctor"
                className="group flex items-center p-4 bg-blue-50/50 border border-blue-100 rounded-2xl hover:bg-blue-50 hover:shadow-md hover:shadow-blue-500/5 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 mr-4 group-hover:scale-110 transition-transform">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 group-hover:text-blue-700 transition-colors">Add New Doctor</h3>
                  <p className="text-xs text-slate-500">Register new staff</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/admin/users"
                className="group flex items-center p-4 bg-slate-50/50 border border-slate-100 rounded-2xl hover:bg-slate-50 hover:shadow-md hover:shadow-slate-500/5 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 mr-4 group-hover:scale-110 transition-transform">
                  <Users className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900">Manage Users</h3>
                  <p className="text-xs text-slate-500">View patients & admins</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-600 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/admin/appointments"
                className="group flex items-center p-4 bg-purple-50/50 border border-purple-100 rounded-2xl hover:bg-purple-50 hover:shadow-md hover:shadow-purple-500/5 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 mr-4 group-hover:scale-110 transition-transform">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 group-hover:text-purple-700 transition-colors">All Appointments</h3>
                  <p className="text-xs text-slate-500">Monitor system wide</p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-purple-600 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <Shield className="w-8 h-8 text-green-500" />
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">System Status</p>
                  <p className="text-sm font-bold text-green-600">All Systems Operational</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard