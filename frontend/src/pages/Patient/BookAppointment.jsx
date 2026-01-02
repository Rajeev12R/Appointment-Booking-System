import React, { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { patientAPI, appointmentAPI } from '../../services/api'
import { Calendar, Clock, AlertCircle, Check, ArrowRight } from 'lucide-react'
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

  const handleTimeSlotSelect = (slot) => {
    setFormData(prev => ({ ...prev, timeSlot: slot }))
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
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Book Appointment</h1>
        <p className="text-slate-500 mt-2">Complete the form below to schedule your visit</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Booking Form */}
        <div className="flex-1">
          <form onSubmit={handleSubmit} className="space-y-8">

            {/* 1. Doctor Selection */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">1</span>
                Select Specialist
              </h2>

              {fetchingDoctors ? (
                <div className="flex items-center justify-center h-32">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {doctors.map((doctor) => (
                    <div
                      key={doctor._id}
                      onClick={() => handleDoctorSelect(doctor)}
                      className={`cursor-pointer p-4 border rounded-2xl transition-all ${selectedDoctor?._id === doctor._id
                        ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500'
                        : 'border-slate-200 hover:border-blue-200 hover:bg-slate-50'
                        }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-200 overflow-hidden">
                          {doctor.user?.profilePicture ? (
                            <img
                              src={doctor.user.profilePicture.startsWith('/uploads')
                                ? `http://localhost:3000${doctor.user.profilePicture}`
                                : doctor.user.profilePicture
                              }
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center font-bold text-slate-500">
                              {doctor.user?.name?.charAt(0)}
                            </div>
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900">{doctor.user?.name}</h4>
                          <p className="text-sm text-blue-600 font-medium">{doctor.specialization}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 2. Schedule */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">2</span>
                Choose Date & Time
              </h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Select Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-3">Available Slots</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => handleTimeSlotSelect(slot)}
                        className={`py-2 px-3 rounded-xl text-sm font-medium transition-all ${formData.timeSlot === slot
                          ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20 transform scale-105'
                          : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                          }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Details */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center">
                <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">3</span>
                Visit Details
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Symptoms</label>
                  <textarea
                    name="symptoms"
                    value={formData.symptoms}
                    onChange={handleChange}
                    rows="3"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Describe your symptoms..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Notes (Optional)</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="2"
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="Any other details..."
                  />
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg shadow-xl shadow-blue-500/30 hover:bg-blue-700 transition-all hover:-translate-y-1 disabled:opacity-70 flex items-center justify-center"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </div>
                ) : (
                  <>
                    Confirm Booking <ArrowRight className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Sidebar Summary */}
        <div className="lg:w-96">
          <div className="sticky top-24 space-y-6">
            <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl">
              <h3 className="text-lg font-bold mb-6">Booking Summary</h3>

              {selectedDoctor ? (
                <div className="space-y-6">
                  <div className="flex items-center gap-4 pb-6 border-b border-white/10">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 overflow-hidden">
                      {selectedDoctor.user?.profilePicture ? (
                        <img
                          src={selectedDoctor.user.profilePicture.startsWith('/uploads')
                            ? `http://localhost:3000${selectedDoctor.user.profilePicture}`
                            : selectedDoctor.user.profilePicture
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-bold text-white/50">
                          {selectedDoctor.user?.name?.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-white font-bold text-lg">{selectedDoctor.user?.name}</p>
                      <p className="text-blue-200">{selectedDoctor.specialization}</p>
                    </div>
                  </div>

                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Date</span>
                      <span className="font-medium">{formData.date || 'Not selected'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Time</span>
                      <span className="font-medium">{formData.timeSlot || 'Not selected'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Fee</span>
                      <span className="font-medium">₹{selectedDoctor.consultationFee}</span>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-white/10 mt-auto">
                    <div className="flex justify-between items-end">
                      <span className="text-slate-400">Total</span>
                      <span className="text-2xl font-bold pb-1">₹{selectedDoctor.consultationFee}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400">
                  <p>Select a doctor to see summary</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookAppointment