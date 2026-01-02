import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { patientAPI } from '../../services/api'
import {
  Search,
  Filter,
  Star,
  Clock,
  DollarSign,
  Calendar,
  MapPin,
  ArrowRight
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
      setDoctors(response.data.data || [])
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
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 mb-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Find Specialists</h1>
          <p className="text-slate-500 mt-2">Browse and book appointments with top doctors</p>
        </div>
      </div>

      {/* Floating Filter Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-lg border border-slate-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name or specialization..."
            value={filters.specialization}
            onChange={(e) => handleFilterChange('specialization', e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-slate-900 placeholder:text-slate-400"
          />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <select
            value={filters.availability}
            onChange={(e) => handleFilterChange('availability', e.target.value)}
            className="flex-1 md:w-48 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium text-slate-700"
          >
            <option value="">Availability</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
          </select>
          <button
            onClick={fetchDoctors}
            className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 flex items-center gap-2"
          >
            <Filter className="w-4 h-4" />
            <span className="hidden md:inline">Filter</span>
          </button>
        </div>
      </div>

      {/* Doctors Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white h-72 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 border-dashed">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-slate-400" />
          </div>
          <p className="text-xl font-bold text-slate-900">No doctors found</p>
          <p className="text-slate-500 mt-2">Try adjusting your search criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor) => (
            <div key={doctor._id} className="group bg-white rounded-3xl p-6 border border-slate-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-[100px] -mr-8 -mt-8 -z-0 transition-transform group-hover:scale-150"></div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 p-1">
                    <div className="w-full h-full rounded-xl overflow-hidden bg-white flex items-center justify-center">
                      {doctor.user?.profilePicture ? (
                        <img
                          src={doctor.user.profilePicture.startsWith('/uploads')
                            ? `http://localhost:3000${doctor.user.profilePicture}`
                            : doctor.user.profilePicture
                          }
                          alt={doctor.user.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-3xl font-bold text-slate-400">
                          {doctor.user?.name?.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${doctor.isAvailable
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                    }`}>
                    {doctor.isAvailable ? 'Available' : 'Busy'}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    Dr. {doctor.user?.name}
                  </h3>
                  <p className="text-blue-500 font-medium mb-2">{doctor.specialization}</p>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-bold text-slate-900">{doctor.rating.toFixed(1)}</span>
                    <span className="text-slate-400 text-sm font-normal">({doctor.totalRatings} reviews)</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6 border-t border-slate-100 pt-4">
                  <div className="flex items-center text-slate-600 text-sm">
                    <Clock className="w-4 h-4 mr-3 text-slate-400" />
                    {doctor.experience} years experience
                  </div>
                  <div className="flex items-center text-slate-600 text-sm">
                    <DollarSign className="w-4 h-4 mr-3 text-slate-400" />
                    <span className="font-medium text-slate-900">₹{doctor.consultationFee}</span>
                    <span className="ml-1 text-slate-400">/ visit</span>
                  </div>
                </div>

                <Link
                  to={`/book-appointment?doctorId=${doctor._id}`}
                  className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold flex items-center justify-center group-hover:bg-blue-600 transition-colors shadow-lg shadow-slate-900/10 group-hover:shadow-blue-500/20"
                >
                  Book Appointment
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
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