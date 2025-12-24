import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { patientAPI } from '../../services/api'
import { 
  Search, 
  Filter, 
  Star, 
  Clock, 
  DollarSign,
  Calendar
} from 'lucide-react'
import toast from 'react-hot-toast'

const Doctors = () => {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    specialization: '',
    availability: ''
  })

  useEffect(() => {
    fetchDoctors()
  }, [filters])

const fetchDoctors = async () => {
  try {
    setLoading(true)
    const response = await patientAPI.getDoctors(filters)
    console.log('Full API response:', response)
    console.log('Response data:', response.data)
    console.log('Doctors array:', response.data.data)
    
    // Try different approaches:
    // Option 1: Your current approach
    setDoctors(response.data.data || [])
    
    // Option 2: If the structure is nested differently
    // setDoctors(response.data?.data?.data || response.data?.data || [])
  } catch (error) {
    toast.error('Failed to load doctors')
    console.error('Error fetching doctors:', error)
  } finally {
    setLoading(false)
  }
}
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Find Doctors</h1>
        <p className="text-gray-600 mt-1">Book appointments with specialists</p>
      </div>

      {/* Filters */}
      <div className="card p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by specialization..."
                value={filters.specialization}
                onChange={(e) => handleFilterChange('specialization', e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>
          <div className="flex gap-4">
            <select
              value={filters.availability}
              onChange={(e) => handleFilterChange('availability', e.target.value)}
              className="input"
            >
              <option value="">All Availability</option>
              <option value="today">Available Today</option>
              <option value="week">This Week</option>
            </select>
            <button
              onClick={fetchDoctors}
              className="btn btn-primary flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Apply Filters
            </button>
          </div>
        </div>
      </div>

      {/* Doctors Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : doctors.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No doctors found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <div key={doctor._id} className="card p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                  {doctor.user?.profilePicture ? (
                    <img
                      src={doctor.user.profilePicture}
                      alt={doctor.user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xl font-bold text-gray-600">
                      {doctor.user?.name?.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{doctor.user?.name}</h3>
                  <p className="text-blue-600 font-medium">{doctor.specialization}</p>
                  <div className="flex items-center mt-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">
                      {doctor.rating.toFixed(1)} ({doctor.totalRatings} reviews)
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-600">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-sm">{doctor.experience} years experience</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <DollarSign className="w-4 h-4 mr-2" />
                  <span className="text-sm">₹{doctor.consultationFee} consultation fee</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="text-sm">
                    {Object.values(doctor.availability).filter(v => v).length} days/week
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                    doctor.isAvailable 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {doctor.isAvailable ? 'Available' : 'Not Available'}
                  </span>
                </div>
                <Link
                  to={`/book-appointment?doctorId=${doctor._id}`}
                  className="btn btn-primary text-sm"
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Doctors