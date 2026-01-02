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
  Search,
  Filter,
  Plus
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
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Doctors Management</h1>
          <p className="text-slate-500 mt-2">Manage medical staff and profiles</p>
        </div>
        <Link
          to="/admin/add-doctor"
          className="btn btn-primary flex items-center justify-center gap-2 px-6 py-3 rounded-xl shadow-lg shadow-blue-500/30 hover:scale-105 transition-transform"
        >
          <Plus className="w-5 h-5" />
          Add New Doctor
        </Link>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl"><User className="w-5 h-5" /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Total</p>
            <p className="text-xl font-bold text-slate-900">{doctors.length}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-50 text-green-600 rounded-xl"><Stethoscope className="w-5 h-5" /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Available</p>
            <p className="text-xl font-bold text-slate-900">{doctors.filter(d => d.isAvailable).length}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-xl"><Award className="w-5 h-5" /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Avg Exp</p>
            <p className="text-xl font-bold text-slate-900">
              {doctors.length > 0 ? Math.round(doctors.reduce((sum, d) => sum + (d.experience || 0), 0) / doctors.length) : 0} yrs
            </p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-orange-50 text-orange-600 rounded-xl"><DollarSign className="w-5 h-5" /></div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Avg Fee</p>
            <p className="text-xl font-bold text-slate-900">
              ₹{doctors.length > 0 ? Math.round(doctors.reduce((sum, d) => sum + (d.consultationFee || 0), 0) / doctors.length) : 0}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center">
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, specialization, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 placeholder:text-slate-400 font-medium"
          />
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              value={filterSpecialization}
              onChange={(e) => setFilterSpecialization(e.target.value)}
              className="w-full pl-10 pr-8 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 font-medium appearance-none cursor-pointer"
            >
              <option value="">All Specializations</option>
              {specializations.map((spec) => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </div>

          {(search || filterSpecialization) && (
            <button
              onClick={() => { setSearch(""); setFilterSpecialization(""); }}
              className="px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-xl font-medium transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Doctors Grid */}
      {filteredDoctors.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-slate-100 border-dashed">
          <Stethoscope className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-slate-900">No doctors found</h3>
          <p className="text-slate-500 mt-2">Try adjusting your filters or add a new doctor.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor._id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden group"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 overflow-hidden shadow-inner">
                      {doctor.user?.profilePicture ? (
                        <img src={doctor.user.profilePicture.startsWith("/uploads") ? `http://localhost:3000${doctor.user.profilePicture}` : doctor.user.profilePicture} alt={doctor.user.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-blue-100 text-blue-600 text-xl font-bold">
                          {doctor.user?.name?.charAt(0).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-slate-900 leading-tight">{doctor.user?.name}</h3>
                      <p className="text-blue-600 font-medium text-sm">{doctor.specialization}</p>
                      <p className="text-slate-500 text-xs mt-1">{doctor.experience} years exp.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span className="truncate">{doctor.user?.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg">
                    <Phone className="w-4 h-4 text-slate-400" />
                    <span>{doctor.user?.phone}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2 px-1">
                    <span className="text-slate-500">Fee:</span>
                    <span className="font-bold text-slate-900">₹{doctor.consultationFee}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link to={`/admin/edit-doctor/${doctor._id}`} className="flex-1 py-2 text-center text-sm font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors">
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(doctor._id, doctor.user?.name)}
                    className="flex-none p-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className={`h-2 w-full ${doctor.isAvailable ? 'bg-green-500' : 'bg-red-500'}`}></div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminDoctors
