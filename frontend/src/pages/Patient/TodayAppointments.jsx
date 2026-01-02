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
  AlertCircle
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

  // Group appointments by status
  const pendingAppointments = appointments.filter(apt => apt.status === 'pending')
  const confirmedAppointments = appointments.filter(apt => apt.status === 'confirmed')
  const completedAppointments = appointments.filter(apt => apt.status === 'completed')

  const renderAppointmentList = (appointments, title, icon) => {
    if (appointments.length === 0) return null

    const Icon = icon

    return (
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <div className="p-2 bg-blue-100 rounded-lg mr-3">
            <Icon className="w-5 h-5 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <span className="ml-2 text-sm text-gray-600">({appointments.length})</span>
        </div>

        <div className="space-y-4">
          {appointments.map((appointment) => (
            <div key={appointment._id} className="card p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">
                      Dr. {appointment.doctor?.user?.name}
                    </h3>
                    <p className="text-blue-600">{appointment.doctor?.specialization}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center text-gray-600">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="text-sm">
                          {formatDate(appointment.date)}
                        </span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Clock className="w-4 h-4 mr-2" />
                        <span className="text-sm">{appointment.timeSlot}</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Stethoscope className="w-4 h-4 mr-2" />
                        <span className="text-sm">₹{appointment.doctor?.consultationFee}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 mt-3">{appointment.symptoms}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                    {getStatusLabel(appointment.status)}
                  </span>

                  {appointment.diagnosis && (
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">Diagnosis:</p>
                      <p className="text-sm text-gray-600">{appointment.diagnosis}</p>
                    </div>
                  )}

                  {['pending', 'confirmed'].includes(appointment.status) && (
                    <button
                      onClick={() => handleCancel(appointment._id)}
                      className="btn btn-danger text-sm flex items-center gap-2"
                    >
                      <XCircle className="w-4 h-4" />
                      Cancel Appointment
                    </button>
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
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Today's Appointments</h1>
        <p className="text-gray-600 mt-1">Your appointments for today ({new Date().toLocaleDateString()})</p>
      </div>

      {appointments.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No appointments today</h3>
          <p className="text-gray-600 mb-6">You have no appointments scheduled for today.</p>
          <Link to="/book-appointment" className="btn btn-primary">
            Book an Appointment
          </Link>
        </div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Pending</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {pendingAppointments.length}
                  </p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <AlertCircle className="w-6 h-6 text-yellow-600" />
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Confirmed</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {confirmedAppointments.length}
                  </p>
                </div>
                <div className="p-3 bg-green-100 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {completedAppointments.length}
                  </p>
                </div>
                <div className="p-3 bg-blue-100 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Appointment Lists */}
          {renderAppointmentList(confirmedAppointments, 'Confirmed Appointments', CheckCircle)}
          {renderAppointmentList(pendingAppointments, 'Pending Appointments', AlertCircle)}
          {renderAppointmentList(completedAppointments, 'Completed Appointments', CheckCircle)}
        </>
      )}
    </div>
  )
}

export default TodayAppointments