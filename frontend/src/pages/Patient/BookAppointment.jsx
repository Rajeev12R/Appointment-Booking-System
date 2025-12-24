import React, { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { patientAPI, appointmentAPI } from '../../services/api'
import { Calendar, Clock, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'

const BookAppointment = () => {
  const [searchParams] = useSearchParams()
  const doctorId = searchParams.get('doctorId')
  const navigate = useNavigate()

  const [doctors, setDoctors] = useState([])
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [formData, setFormData] = useState({
    doctorId: '',
    date: '',
    timeSlot: '',
    symptoms: '',
    notes: ''
  })
  const [loading, setLoading] = useState(false)
  const [fetchingDoctors, setFetchingDoctors] = useState(true)

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ]

  useEffect(() => {
    fetchDoctors()
  }, [])

  useEffect(() => {
    if (doctorId && doctors.length > 0) {
      const doctor = doctors.find(d => d._id === doctorId)
      if (doctor) {
        setSelectedDoctor(doctor)
        setFormData(prev => ({ ...prev, doctorId }))
      }
    }
  }, [doctorId, doctors])

  const fetchDoctors = async () => {
    try {
      setFetchingDoctors(true)
      const response = await patientAPI.getDoctors()
      setDoctors(response.data.data || [])
    } catch (error) {
      toast.error('Failed to load doctors')
    } finally {
      setFetchingDoctors(false)
    }
  }

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor)
    setFormData(prev => ({ ...prev, doctorId: doctor._id }))
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.doctorId || !formData.date || !formData.timeSlot || !formData.symptoms) {
      toast.error('Please fill all required fields')
      return
    }

    setLoading(true)
    try {
      await appointmentAPI.bookAppointment(formData)
      toast.success('Appointment booked successfully!')
      navigate('/appointments')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book appointment')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Book Appointment</h1>
        <p className="text-gray-600 mt-1">Schedule a consultation with a doctor</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="card p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Doctor Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Doctor *
                </label>
                {fetchingDoctors ? (
                  <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {doctors.map((doctor) => (
                      <button
                        key={doctor._id}
                        type="button"
                        onClick={() => handleDoctorSelect(doctor)}
                        className={`p-4 border rounded-lg text-left transition-colors ${selectedDoctor?._id === doctor._id
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                          }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                            {doctor.user?.profilePicture ? (
                              <img
                                src={doctor.user.profilePicture}
                                alt={doctor.user.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span className="font-bold text-gray-600">
                                {doctor.user?.name?.charAt(0).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">
                              {doctor.user?.name}
                            </h4>
                            <p className="text-sm text-blue-600">{doctor.specialization}</p>
                            <p className="text-sm text-gray-600">
                              ₹{doctor.consultationFee} • {doctor.experience} yrs exp
                            </p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Appointment Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="input pl-10"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time Slot *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select
                      name="timeSlot"
                      value={formData.timeSlot}
                      onChange={handleChange}
                      className="input pl-10"
                      required
                    >
                      <option value="">Select time slot</option>
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Symptoms */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Symptoms / Reason for Visit *
                </label>
                <textarea
                  name="symptoms"
                  value={formData.symptoms}
                  onChange={handleChange}
                  rows="4"
                  className="input"
                  placeholder="Describe your symptoms in detail..."
                  required
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows="3"
                  className="input"
                  placeholder="Any additional information..."
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary px-8"
                >
                  {loading ? 'Booking...' : 'Book Appointment'}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Selected Doctor Info */}
        <div>
          {selectedDoctor && (
            <div className="card p-6 sticky top-6">
              <div className="text-center mb-6">
                <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center mx-auto mb-4 overflow-hidden">
                  {selectedDoctor.user?.profilePicture ? (
                    <img
                      src={selectedDoctor.user.profilePicture}
                      alt={selectedDoctor.user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-gray-600">
                      {selectedDoctor.user?.name?.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-gray-900 text-lg">
                  {selectedDoctor.user?.name}
                </h3>
                <p className="text-blue-600 font-medium">{selectedDoctor.specialization}</p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Experience:</span>
                  <span className="font-medium">{selectedDoctor.experience} years</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Consultation Fee:</span>
                  <span className="font-medium">₹{selectedDoctor.consultationFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rating:</span>
                  <span className="font-medium">
                    {selectedDoctor.rating.toFixed(1)}/5
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-medium ${selectedDoctor.isAvailable
                    ? 'text-green-600'
                    : 'text-red-600'
                    }`}>
                    {selectedDoctor.isAvailable ? 'Available' : 'Not Available'}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-medium text-gray-900 mb-3">Availability</h4>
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
                    const isAvailable = selectedDoctor.availability?.[key]
                    return (
                      <div
                        key={key}
                        className={`text-center p-2 rounded ${isAvailable
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600'
                          }`}
                      >
                        <div className="text-xs font-medium">{label}</div>
                        <div className="text-xs">
                          {isAvailable ? '✓' : '✗'}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BookAppointment