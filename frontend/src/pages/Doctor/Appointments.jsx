import React, { useState, useEffect } from 'react'
import { doctorAPI, appointmentAPI } from '../../services/api'
import { Calendar, Clock, User, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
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
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      case 'completed': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const openEditModal = (appointment) => {
    setEditingAppointment(appointment)
    setEditForm({
      diagnosis: appointment.diagnosis || '',
      prescription: appointment.prescription || '',
    })
  }

  const closeEditModal = () => {
    setEditingAppointment(null)
    setEditForm({ diagnosis: '', prescription: '' })
  }

  const handleSaveConsultation = async () => {
    if (!editingAppointment) return
    await updateStatus(
      editingAppointment._id,
      'completed',
      editForm.diagnosis,
      editForm.prescription
    )
    closeModal()
  }

  const closeModal = () => {
    setEditingAppointment(null)
    setEditForm({ diagnosis: '', prescription: '' })
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
        <p className="text-gray-600 mt-1">Manage patient appointments</p>
      </div>

      {/* Filters */}
      <div className="card p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="input"
              >
                <option value="">All Status</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date
              </label>
              <input
                type="date"
                value={filters.date}
                onChange={(e) => setFilters({ ...filters, date: e.target.value })}
                className="input"
              />
            </div>
          </div>
          <button
            onClick={() => setFilters({ status: '', date: '' })}
            className="btn btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Appointments List */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : appointments.length === 0 ? (
        <div className="text-center py-12">
          <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No appointments found</p>
        </div>
      ) : (
        <div className="space-y-6">
          {appointments.map((appointment) => (
            <div key={appointment._id} className="card p-6">
              <div className yang="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900">
                        {appointment.patient?.name}
                      </h3>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center text-gray-600">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span className="text-sm">
                            {new Date(appointment.date).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Clock className="w-4 h-4 mr-2" />
                          <span className="text-sm">{appointment.timeSlot}</span>
                        </div>
                      </div>
                      <div className="mt-4">
                        <p className="text-gray-900 font-medium mb-1">Symptoms:</p>
                        <p className="text-gray-600">{appointment.symptoms}</p>
                      </div>
                      {appointment.notes && (
                        <div className="mt-3">
                          <p className="text-gray-900 font-medium mb-1">Notes:</p>
                          <p className="text-gray-600">{appointment.notes}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="md:w-80">
                  <div className="space-y-4">
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>

                    {/* Action Buttons */}
                    {appointment.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateStatus(appointment._id, 'confirmed')}
                          className="btn btn-primary flex-1 flex items-center justify-center gap-2"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Confirm
                        </button>
                        <button
                          onClick={() => updateStatus(appointment._id, 'cancelled')}
                          className="btn btn-danger flex-1 flex items-center justify-center gap-2"
                        >
                          <XCircle className="w-4 h-4" />
                          Reject
                        </button>
                      </div>
                    )}

                    {appointment.status === 'confirmed' && (
                      <button
                        onClick={() => openEditModal(appointment)}
                        className="btn btn-primary w-full flex items-center justify-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Add Diagnosis &amp; Complete
                      </button>
                    )}

                    {appointment.status === 'completed' && (
                      <div className="space-y-3">
                        {appointment.diagnosis && (
                          <div>
                            <p className="text-sm font-medium text-gray-900 mb-1">Diagnosis:</p>
                            <p className="text-sm text-gray-600 whitespace-pre-line">
                              {appointment.diagnosis}
                            </p>
                          </div>
                        )}
                        {appointment.prescription && (
                          <div>
                            <p className="text-sm font-medium text-gray-900 mb-1">Prescription:</p>
                            <p className="text-sm text-gray-600 whitespace-pre-line">
                              {appointment.prescription}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Consultation Details Modal */}
      {editingAppointment && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Consultation Details</h2>
                <p className="text-sm text-gray-600">
                  {editingAppointment.patient?.name} •{' '}
                  {new Date(editingAppointment.date).toLocaleDateString()} at{' '}
                  {editingAppointment.timeSlot}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              <div>
                <p className="text-sm font-medium text-gray-900 mb-1">Symptoms</p>
                <p className="text-sm text-gray-600 bg-gray-50 rounded-md p-3">
                  {editingAppointment.symptoms}
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Diagnosis
                </label>
                <textarea
                  value={editForm.diagnosis}
                  onChange={(e) => setEditForm({ ...editForm, diagnosis: e.target.value })}
                  rows={4}
                  className="input min-h-[120px] resize-y"
                  placeholder="Describe your findings, diagnosis, and any relevant observations..."
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Prescription
                </label>
                <textarea
                  value={editForm.prescription}
                  onChange={(e) => setEditForm({ ...editForm, prescription: e.target.value })}
                  rows={4}
                  className="input min-h-[120px] resize-y"
                  placeholder="List medications, dosage, and any additional instructions..."
                />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={closeModal}
                className="btn btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveConsultation}
                className="btn btn-primary flex items-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />
                Save &amp; Mark as Completed
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default DoctorAppointments