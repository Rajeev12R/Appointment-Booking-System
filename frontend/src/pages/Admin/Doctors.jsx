import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { adminAPI } from "../../services/api"
import {
  Pencil,
  Trash2,
  User,
  Phone,
  Mail,
  Stethoscope,
  DollarSign,
  Award,
  Eye,
} from "lucide-react"
import toast from "react-hot-toast"

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [filterSpecialization, setFilterSpecialization] = useState("")

  useEffect(() => {
    fetchDoctors()
  }, [])

  const fetchDoctors = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getDoctors()
      setDoctors(response.data.data || [])
    } catch (error) {
      toast.error("Failed to load doctors")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete Dr. ${name}?`)) return

    try {
      await adminAPI.deleteDoctor(id)
      toast.success("Doctor deleted successfully")
      fetchDoctors()
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete doctor")
    }
  }

  // Filter doctors based on search and specialization
  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialization?.toLowerCase().includes(search.toLowerCase()) ||
      doctor.user?.email?.toLowerCase().includes(search.toLowerCase())

    const matchesSpecialization =
      !filterSpecialization || doctor.specialization === filterSpecialization

    return matchesSearch && matchesSpecialization
  })

  // Get unique specializations for filter
  const specializations = [
    ...new Set(doctors.map((d) => d.specialization).filter(Boolean)),
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Doctors Management
            </h1>
            <p className="text-gray-600 mt-1">
              Manage all doctors in the system
            </p>
          </div>
          <Link to="/admin/add-doctor" className="btn btn-primary">
            + Add New Doctor
          </Link>
        </div>
      </div>
      {/* Stats */}
      <div className="mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg mr-3">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Doctors</p>
              <p className="text-xl font-bold text-gray-900">
                {doctors.length}
              </p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg mr-3">
              <User className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Available</p>
              <p className="text-xl font-bold text-gray-900">
                {doctors.filter((d) => d.isAvailable).length}
              </p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg mr-3">
              <Award className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Experience</p>
              <p className="text-xl font-bold text-gray-900">
                {doctors.length > 0
                  ? Math.round(
                      doctors.reduce((sum, d) => sum + (d.experience || 0), 0) /
                        doctors.length
                    )
                  : 0}{" "}
                years
              </p>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg mr-3">
              <DollarSign className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Avg Fee</p>
              <p className="text-xl font-bold text-gray-900">
                {doctors.length > 0
                  ? Math.round(
                      doctors.reduce(
                        (sum, d) => sum + (d.consultationFee || 0),
                        0
                      ) / doctors.length
                    )
                  : 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search doctors by name, specialization, or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input"
            />
          </div>
          <div className="flex gap-4">
            <select
              value={filterSpecialization}
              onChange={(e) => setFilterSpecialization(e.target.value)}
              className="input"
            >
              <option value="">All Specializations</option>
              {specializations.map((spec) => (
                <option key={spec} value={spec}>
                  {spec}
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                setSearch("")
                setFilterSpecialization("")
              }}
              className="btn btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Doctors Grid */}
      {filteredDoctors.length === 0 ? (
        <div className="text-center py-12">
          <Stethoscope className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No doctors found</p>
          {search || filterSpecialization ? (
            <p className="text-gray-600 mt-2">
              Try changing your search criteria
            </p>
          ) : (
            <Link to="/admin/add-doctor" className="btn btn-primary mt-4">
              Add First Doctor
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor._id}
              className="card p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                    {doctor.user?.profilePicture ? (
                      <img
                        src={
                          doctor.user.profilePicture.startsWith("/uploads")
                            ? `http://localhost:3000${doctor.user.profilePicture}`
                            : doctor.user.profilePicture
                        }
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
                    <h3 className="font-bold text-gray-900">
                      {doctor.user?.name}
                    </h3>
                    <p className="text-blue-600 font-medium">
                      {doctor.specialization}
                    </p>
                    <div className="flex items-center mt-1">
                      <Award className="w-4 h-4 text-yellow-500 mr-1" />
                      <span className="text-sm text-gray-600">
                        {doctor.experience} years experience
                      </span>
                    </div>
                  </div>
                </div>
                <span
                  className={`px-2 py-1 rounded-full text-xs font-medium ${
                    doctor.isAvailable
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {doctor.isAvailable ? "Available" : "Unavailable"}
                </span>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center text-gray-600">
                  <Mail className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="text-sm truncate">{doctor.user?.email}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="text-sm">{doctor.user?.phone}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <DollarSign className="w-4 h-4 mr-2 flex-shrink-0" />
                  <span className="text-sm">
                    ₹{doctor.consultationFee} consultation
                  </span>
                </div>
                {doctor.bio && (
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {doctor.bio}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2">
                  <Link
                    to={`/admin/edit-doctor/${doctor._id}`}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Pencil className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleDelete(doctor._id, doctor.user?.name)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <Link
                  to={`/admin/doctors/${doctor._id}`}
                  className="flex items-center text-sm text-blue-600 hover:text-blue-700"
                >
                  <Eye className="w-4 h-4 mr-1" />
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  )
}

export default AdminDoctors
