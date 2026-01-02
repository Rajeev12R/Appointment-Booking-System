import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { patientAPI, appointmentAPI } from '../../services/api'
import {
  Calendar,
  Clock,
  User,
  Stethoscope,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus
} from 'lucide-react'
import toast from 'react-hot-toast'
import { formatDate, getStatusColor, getStatusLabel } from '../../utils/helpers'

const TodayAppointments = () => {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTodayAppointments()
  }, [])

  const fetchTodayAppointments = async () => {
    try {
      setLoading(true)
      const response = await patientAPI.getTodayAppointments()
      setAppointments(response.data.data || [])
    } catch (error) {
      toast.error('Failed to load today\'s appointments')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return

    try {
      await appointmentAPI.cancelAppointment(id)
      toast.success('Appointment cancelled successfully')
      fetchTodayAppointments()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel appointment')
    }
  }

  const pendingAppointments = appointments.filter(apt => apt.status === 'pending')
  const confirmedAppointments = appointments.filter(apt => apt.status === 'confirmed')
  const completedAppointments = appointments.filter(apt => apt.status === 'completed')

  const renderAppointmentList = (appointments, title, icon, colorClass) => {
    if (appointments.length === 0) return null

    const Icon = icon

    return (
      <div className="mb-8 animate-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center mb-4">
          <div className={`p-2 ${colorClass} bg-opacity-10 rounded-lg mr-3`}>
            <Icon className={`w-5 h-5 ${colorClass}`} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <span className="ml-2 px-2 py-0.5 bg-slate-100 rounded-full text-xs font-bold text-slate-600">{appointments.length}</span>
        </div>

        <div className="grid gap-4">
          {appointments.map((appointment) => (
            <div key={appointment._id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center flex-shrink-0">
                    {appointment.doctor?.user?.profilePicture ? (
                      <img src={appointment.doctor.user.profilePicture} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      <span className="text-xl font-bold text-slate-400">{appointment.doctor?.user?.name?.charAt(0)}</span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-lg text-slate-900">Dr. {appointment.doctor?.user?.name}</h3>
                    <p className="text-blue-600 font-medium">{appointment.doctor?.specialization}</p>

                    <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-500">
                      <div className="flex items-center gap-1.5 text-slate-900 font-medium">
                        <Clock className="w-4 h-4 text-blue-500" />
                        {appointment.timeSlot}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Stethoscope className="w-4 h-4" />
                        ₹{appointment.doctor?.consultationFee}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end justify-between">
                  {['pending', 'confirmed'].includes(appointment.status) && (
                    <button
                      onClick={() => handleCancel(appointment._id)}
                      className="px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      Cancel
                    </button>
                  )}
                  {appointment.diagnosis && (
                    <div className="mt-2 text-right">
                      <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">Diagnosis Available</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Today's Schedule</h1>
          <p className="text-slate-500 mt-2">{new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
        <Link to="/book-appointment" className="hidden md:flex items-center px-4 py-2 bg-slate-900 text-white rounded-xl font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/10">
          <Plus className="w-4 h-4 mr-2" />
          Book New
        </Link>
      </div>

      {appointments.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-slate-100 border-dashed">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-10 h-10 text-blue-500" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">No appointments today</h3>
          <p className="text-slate-500 mb-8 max-w-sm mx-auto">Your schedule is clear. Take a break or book an appointment if you need one.</p>
          <Link to="/book-appointment" className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors hover:shadow-lg hover:shadow-blue-500/30">
            Book Appointment
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-slate-500">Pending</p>
                  <h3 className="text-3xl font-bold text-slate-900 mt-2">{pendingAppointments.length}</h3>
                </div>
                <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                  <AlertCircle className="w-6 h-6" />
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-slate-500">Confirmed</p>
                  <h3 className="text-3xl font-bold text-slate-900 mt-2">{confirmedAppointments.length}</h3>
                </div>
                <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                  <CheckCircle className="w-6 h-6" />
                </div>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-slate-500">Completed</p>
                  <h3 className="text-3xl font-bold text-slate-900 mt-2">{completedAppointments.length}</h3>
                </div>
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                  <CheckCircle className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {renderAppointmentList(confirmedAppointments, 'Confirmed', CheckCircle, 'text-green-600')}
            {renderAppointmentList(pendingAppointments, 'Pending Confirmation', AlertCircle, 'text-amber-600')}
            {renderAppointmentList(completedAppointments, 'Completed', CheckCircle, 'text-blue-600')}
          </div>
        </>
      )}
    </div>
  )
}

export default TodayAppointments