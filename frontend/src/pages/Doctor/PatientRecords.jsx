import React, { useState, useEffect } from 'react'
import { doctorAPI } from '../../services/api'
import {
  Users,
  Calendar,
  FileText,
  Stethoscope,
  User,
  Phone,
  Mail,
  Clock,
  Search,
  ArrowRight
} from 'lucide-react'
import toast from 'react-hot-toast'
import { formatDate, calculateAge } from '../../utils/helpers'

const PatientRecords = () => {
  const [patients, setPatients] = useState([])
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [healthRecords, setHealthRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [recordsLoading, setRecordsLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchPatients()
  }, [])

  const fetchPatients = async () => {
    try {
      setLoading(true)
      const response = await doctorAPI.getPatients()
      setPatients(response.data.data || [])
    } catch (error) {
      toast.error('Failed to load patients')
    } finally {
      setLoading(false)
    }
  }

  const fetchPatientRecords = async (patientId) => {
    try {
      setRecordsLoading(true)
      const response = await doctorAPI.getPatientRecords(patientId)
      setHealthRecords(response.data.data || [])
    } catch (error) {
      toast.error('Failed to load health records')
    } finally {
      setRecordsLoading(false)
    }
  }

  const handleSelectPatient = (patient) => {
    setSelectedPatient(patient)
    fetchPatientRecords(patient._id)
  }

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="h-[calc(100vh-140px)] animate-in fade-in duration-500">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Patient Records</h1>
          <p className="text-slate-500">Access medical history and details</p>
        </div>
        {selectedPatient && (
          <button onClick={() => setSelectedPatient(null)} className="lg:hidden text-sm font-bold text-blue-600">
            Back to list
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
        {/* Left Column: Patient List */}
        <div className={`lg:col-span-4 flex flex-col bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden ${selectedPatient ? 'hidden lg:flex' : 'flex'}`}>
          {/* Search Header */}
          <div className="p-4 border-b border-slate-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm font-medium"
              />
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {filteredPatients.length === 0 ? (
              <div className="text-center py-10">
                <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <p className="text-slate-500 text-sm">No patients found</p>
              </div>
            ) : (
              filteredPatients.map(patient => (
                <button
                  key={patient._id}
                  onClick={() => handleSelectPatient(patient)}
                  className={`w-full p-4 rounded-2xl flex items-center gap-4 transition-all ${selectedPatient?._id === patient._id
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                      : 'hover:bg-slate-50 text-slate-900'
                    }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center overflow-hidden ${selectedPatient?._id === patient._id ? 'bg-white/20' : 'bg-slate-100'
                    }`}>
                    {patient.profilePicture ? (
                      <img src={patient.profilePicture} className="w-full h-full object-cover" />
                    ) : (
                      <span className="font-bold">{patient.name.charAt(0)}</span>
                    )}
                  </div>
                  <div className="text-left flex-1 min-w-0">
                    <h3 className="font-bold truncate">{patient.name}</h3>
                    <p className={`text-xs truncate ${selectedPatient?._id === patient._id ? 'text-blue-100' : 'text-slate-500'}`}>
                      Last visit: {formatDate(patient.lastVisit)}
                    </p>
                  </div>
                  {selectedPatient?._id === patient._id && <ArrowRight className="w-4 h-4" />}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Details */}
        <div className={`lg:col-span-8 flex flex-col bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden ${!selectedPatient ? 'hidden lg:flex' : 'flex'}`}>
          {selectedPatient ? (
            <div className="flex flex-col h-full">
              {/* Header Info */}
              <div className="p-8 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-slate-200 overflow-hidden shadow-inner border-4 border-white">
                    {selectedPatient.profilePicture ? (
                      <img src={selectedPatient.profilePicture} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white text-3xl font-bold">
                        {selectedPatient.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">{selectedPatient.name}</h2>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-600">
                      <span className="flex items-center gap-2"><Mail className="w-4 h-4" /> {selectedPatient.email}</span>
                      <span className="flex items-center gap-2"><Phone className="w-4 h-4" /> {selectedPatient.phone}</span>
                      {selectedPatient.dateOfBirth && (
                        <span className="flex items-center gap-2"><User className="w-4 h-4" /> {calculateAge(selectedPatient.dateOfBirth)} yrs</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Records Feed */}
              <div className="flex-1 overflow-y-auto p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg text-slate-900">Medical History</h3>
                  <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">{healthRecords.length} Records</span>
                </div>

                {recordsLoading ? (
                  <div className="flex justify-center py-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div></div>
                ) : healthRecords.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-slate-100 rounded-3xl">
                    <FileText className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-500">No records found for this patient.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {healthRecords.map(record => (
                      <div key={record._id} className="relative pl-8 pb-8 border-l-2 border-slate-100 last:pb-0 last:border-l-0">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-white"></div>
                        <div className="bg-white border border-slate-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-slate-900">{record.title}</h4>
                            <span className="text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded-lg">{formatDate(record.date)}</span>
                          </div>
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-600 px-2 py-1 rounded-md mb-3">
                            {record.recordType}
                          </span>
                          {record.description && <p className="text-slate-600 text-sm mb-3">{record.description}</p>}
                          {record.fileUrl && (
                            <a href={`http://localhost:3000${record.fileUrl}`} target="_blank" className="inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:underline">
                              <FileText className="w-4 h-4" /> View Attachment
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                <Users className="w-10 h-10 text-slate-300" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Select a Patient</h2>
              <p className="text-slate-500 mt-2 max-w-sm">Choose a patient from the list on the left to view their detailed medical history and records.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PatientRecords