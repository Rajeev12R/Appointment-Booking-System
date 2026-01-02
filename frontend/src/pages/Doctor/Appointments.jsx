import React, { useState, useEffect } from 'react'
import { doctorAPI, appointmentAPI } from '../../services/api'
import { Calendar, Clock, User, CheckCircle, XCircle, AlertCircle, Search, Filter, MessageSquare, Clipboard } from 'lucide-react'
import toast from 'react-hot-toast'

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    status: '',
    date: ''
  })
  const [editingAppointment, setEditingAppointment] = useState(null)
  const [editForm, setEditForm] = useState({
    diagnosis: '',
    prescription: '',
  })

  useEffect(() => {
    fetchAppointments()
  }, [filters])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const response = await doctorAPI.getAppointments(filters)
      setAppointments(response.data.data || [])
    } catch (error) {
      toast.error('Failed to load appointments')
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id, status, diagnosis = '', prescription = '') => {
    try {
      await appointmentAPI.updateStatus(id, {
        status,
        diagnosis,
        prescription
      })
      toast.success(`Appointment ${status} successfully`)
      fetchAppointments()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update appointment')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-700'
      case 'pending': return 'bg-amber-100 text-amber-700'
      case 'cancelled': return 'bg-red-100 text-red-700'
      case 'completed': return 'bg-blue-100 text-blue-700'
      default: return 'bg-slate-100 text-slate-700'
    }
  }

  const openEditModal = (appointment) => {
    setEditingAppointment(appointment)
    setEditForm({
      diagnosis: appointment.diagnosis || '',
      prescription: appointment.prescription || '',
    })
  }

  const closeModal = () => {
    setEditingAppointment(null)
    setEditForm({ diagnosis: '', prescription: '' })
  }

  const handleSaveConsultation = async () => {
    if (!editingAppointment) return
    if (!editForm.diagnosis || !editForm.prescription) {
      toast.error("Please provide both diagnosis and prescription")
      return
    }
    await updateStatus(
      editingAppointment._id,
      'completed',
      editForm.diagnosis,
      editForm.prescription
    )
    closeModal()
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Patient Appointments</h1>
          <p className="text-slate-500 mt-2">Manage your schedule and consultations</p>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700 appearance-none cursor-pointer"
            >
              <option value="">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="date"
              value={filters.date}
              onChange={(e) => setFilters({ ...filters, date: e.target.value })}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-700"
            />
          </div>
        </div>

        <button
          onClick={() => setFilters({ status: '', date: '' })}
          className="px-6 py-3 text-slate-600 font-medium hover:bg-slate-50 rounded-xl transition-colors w-full md:w-auto"
        >
          Reset
        </button>
      </div>

      {/* Appointments List */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
        </div>
      ) : appointments.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-slate-100 border-dashed">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-10 h-10 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">No appointments found</h3>
          <p className="text-slate-500 mt-2">Adjust filters or wait for new bookings.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((appointment) => (
            <div key={appointment._id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex flex-col lg:flex-row gap-6">

                {/* Patient Info Column */}
                <div className="lg:w-1/4 flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                    {appointment.patient?.profilePicture ? (
                      <img src={appointment.patient.profilePicture} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-2xl font-bold text-slate-400">{appointment.patient?.name?.charAt(0)}</span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-slate-900">{appointment.patient?.name}</h3>
                    <p className="text-sm text-slate-500 mb-2">Patient</p>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </div>
                </div>

                {/* Details Column */}
                <div className="flex-1 border-l border-slate-50 pl-0 lg:pl-6 space-y-3">
                  <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-700">
                    <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg">
                      <Calendar className="w-4 h-4 text-blue-500" />
                      {new Date(appointment.date).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-lg">
                      <Clock className="w-4 h-4 text-blue-500" />
                      {appointment.timeSlot}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Symptoms</span>
                      <p className="text-slate-700 mt-1 bg-slate-50 p-3 rounded-xl text-sm">{appointment.symptoms || "No symptoms provided"}</p>
                    </div>
                    {appointment.notes && (
                      <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Notes</span>
                        <p className="text-slate-700 mt-1 bg-slate-50 p-3 rounded-xl text-sm">{appointment.notes}</p>
                      </div>
                    )}
                  </div>

                  {appointment.status === 'completed' && (
                    <div className="mt-4 pt-4 border-t border-slate-50 grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                          <Clipboard className="w-3 h-3" /> Diagnosis
                        </span>
                        <p className="text-sm text-slate-600 line-clamp-2">{appointment.diagnosis}</p>
                      </div>
                      <div>
                        <span className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                          <MessageSquare className="w-3 h-3" /> Prescription
                        </span>
                        <p className="text-sm text-slate-600 line-clamp-2">{appointment.prescription}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Actions Column */}
                <div className="lg:w-48 flex flex-col justify-center gap-3">
                  {appointment.status === "pending" && (
                    <>
                      <button
                        onClick={() => updateStatus(appointment._id, "confirmed")}
                        className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" /> Confirm
                      </button>

                      <button
                        onClick={() => updateStatus(appointment._id, "cancelled")}
                        className="w-full py-2.5 bg-white border border-red-200 text-red-600 hover:bg-red-50 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2"
                      >
                        <XCircle className="w-4 h-4" /> Reject
                      </button>
                    </>
                  )}

                  {appointment.status === "confirmed" && (
                    <button
                      onClick={() => openEditModal(appointment)}
                      className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-green-500/20 transition-all flex items-center justify-center gap-2"
                    >
                      <Clipboard className="w-4 h-4" /> Consult
                    </button>
                  )}

                  {appointment.status === 'cancelled' && (
                    <span className="text-center text-sm font-bold text-red-400">Cancelled</span>
                  )}
                  {appointment.status === 'completed' && (
                    <span className="text-center text-sm font-bold text-blue-600 flex items-center justify-center gap-1">
                      <CheckCircle className="w-4 h-4" /> Completed
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Consultation Modal */}
      {editingAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Consultation</h2>
                <p className="text-sm text-slate-500 mt-1">
                  with <span className="font-semibold text-slate-900">{editingAppointment.patient?.name}</span>
                </p>
              </div>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
              >
                <XCircle className="w-6 h-6 text-slate-400" />
              </button>
            </div>

            {/* Body */}
            <div className="p-8 overflow-y-auto space-y-6">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-2">Patient Symptoms</span>
                <p className="text-slate-800 text-sm">{editingAppointment.symptoms}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Diagnosis <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={editForm.diagnosis}
                    onChange={(e) => setEditForm({ ...editForm, diagnosis: e.target.value })}
                    rows={4}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium placeholder:text-slate-400"
                    placeholder="Enter clinical diagnosis details..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">
                    Prescription <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={editForm.prescription}
                    onChange={(e) => setEditForm({ ...editForm, prescription: e.target.value })}
                    rows={4}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium placeholder:text-slate-400"
                    placeholder="Medications, dosages, and instructions..."
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-8 py-6 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-4">
              <button
                onClick={closeModal}
                className="px-6 py-3 font-bold text-slate-600 hover:bg-slate-200 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveConsultation}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 transition-all flex items-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                Complete Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DoctorAppointments