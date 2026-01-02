import React, { useState, useEffect } from 'react'
import { patientAPI, appointmentAPI } from '../../services/api'
import { Calendar, Clock, User, Stethoscope, XCircle, Search, Filter, AlertCircle, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const Appointments = () => {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    status: '',
    date: ''
  })

  useEffect(() => {
    fetchAppointments()
  }, [filters])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const response = await patientAPI.getAppointments(filters)
      setAppointments(response.data.data || [])
    } catch (error) {
      toast.error('Failed to load appointments')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) return

    try {
      await appointmentAPI.cancelAppointment(id)
      toast.success('Appointment cancelled successfully')
      fetchAppointments()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel appointment')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-700 border-green-200'
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200'
      case 'cancelled': return 'bg-red-100 text-red-700 border-red-200'
      case 'completed': return 'bg-blue-100 text-blue-700 border-blue-200'
      default: return 'bg-slate-100 text-slate-700 border-slate-200'
    }
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Appointments</h1>
          <p className="text-slate-500 mt-2">View and manage your scheduled visits</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700 appearance-none"
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="date"
                value={filters.date}
                onChange={(e) => setFilters({ ...filters, date: e.target.value })}
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700"
              />
            </div>
          </div>
          <button
            onClick={() => setFilters({ status: '', date: '' })}
            className="w-full md:w-auto px-4 py-2.5 text-slate-600 hover:text-slate-900 font-medium hover:bg-slate-50 rounded-xl transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Appointments List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : appointments.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 border-dashed">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No appointments found</h3>
          <p className="text-slate-500 mt-2">You don't have any appointments matching your criteria.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {appointments.map((appointment) => (
            <div key={appointment._id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                    {appointment.doctor?.user?.profilePicture ? (
                      <img src={appointment.doctor.user.profilePicture} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      <span className="text-xl font-bold text-blue-600">{appointment.doctor?.user?.name?.charAt(0)}</span>
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-lg text-slate-900">Dr. {appointment.doctor?.user?.name}</h3>
                    <p className="text-blue-600 font-medium">{appointment.doctor?.specialization}</p>

                    <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        {new Date(appointment.date).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-4 h-4" />
                        {appointment.timeSlot}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Stethoscope className="w-4 h-4" />
                        ₹{appointment.doctor?.consultationFee}
                      </div>
                    </div>

                    {appointment.symptoms && (
                      <div className="mt-3 text-slate-600 bg-slate-50 p-3 rounded-xl text-sm">
                        <span className="font-semibold text-slate-900">Symptoms: </span>
                        {appointment.symptoms}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-start md:items-end gap-3">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusColor(appointment.status)}`}>
                    {appointment.status}
                  </span>

                  {appointment.diagnosis && (
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-900">Diagnosis Added</p>
                      <p className="text-xs text-slate-500 truncate max-w-[200px]">{appointment.diagnosis}</p>
                    </div>
                  )}

                  {['pending', 'confirmed'].includes(appointment.status) && (
                    <button
                      onClick={() => handleCancel(appointment._id)}
                      className="px-4 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 mt-auto"
                    >
                      <XCircle className="w-4 h-4" />
                      Cancel Visit
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Appointments