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
  Clock
} from 'lucide-react'
import toast from 'react-hot-toast'
import { formatDate, calculateAge } from '../../utils/helpers'

const PatientRecords = () => {
  const [patients, setPatients] = useState([])
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [healthRecords, setHealthRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [recordsLoading, setRecordsLoading] = useState(false)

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Patient Records</h1>
        <p className="text-gray-600 mt-1">View health records of diagnosed patients</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Patients List */}
        <div className="lg:col-span-1">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Diagnosed Patients</h2>

            {patients.length === 0 ? (
              <div className="text-center py-8">
                <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No patients diagnosed yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {patients.map((patient) => (
                <button
                  key={patient._id}
                  onClick={() => handleSelectPatient(patient)}
                  className={`w-full p-4 border rounded-lg text-left transition-colors ${selectedPatient?._id === patient._id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                      {patient.profilePicture ? (
                        <img
                          src={
                            patient.profilePicture.startsWith('/uploads')
                              ? `http://localhost:3000${patient.profilePicture}`
                              : patient.profilePicture
                          }
                          alt={patient.name}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <span className="font-bold text-gray-600">
                          {patient.name?.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{patient.name}</h3>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <Calendar className="w-3 h-3 mr-1" />
                        <span>Last visit: {formatDate(patient.lastVisit)}</span>
                      </div>
                      {patient.lastDiagnosis && (
                        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                          {patient.lastDiagnosis}
                        </p>
                      )}
                      {patient.lastPrescription && (
                        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                          {patient.lastPrescription}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Patient Details & Records */}
        <div className="lg:col-span-2">
          {selectedPatient ? (
            <>
              {/* Patient Info */}
              <div className="card p-6 mb-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                      {selectedPatient.profilePicture ? (
                        <img
                          src={
                            selectedPatient.profilePicture.startsWith('/uploads')
                              ? `http://localhost:3000${selectedPatient.profilePicture}`
                              : selectedPatient.profilePicture
                          }
                          alt={selectedPatient.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-2xl font-bold text-gray-600">
                          {selectedPatient.name?.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">{selectedPatient.name}</h2>
                      <div className="grid grid-cols-2 gap-4 mt-4">
                        <div className="flex items-center text-gray-600">
                          <Mail className="w-4 h-4 mr-2 flex-shrink-0" />
                          <span className="text-sm">{selectedPatient.email}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Phone className="w-4 h-4 mr-2 flex-shrink-0" />
                          <span className="text-sm">{selectedPatient.phone}</span>
                        </div>
                        {selectedPatient.dateOfBirth && (
                          <div className="flex items-center text-gray-600">
                            <User className="w-4 h-4 mr-2 flex-shrink-0" />
                            <span className="text-sm">
                              {calculateAge(selectedPatient.dateOfBirth)} years
                            </span>
                          </div>
                        )}
                        {selectedPatient.lastVisit && (
                          <div className="flex items-center text-gray-600">
                            <Clock className="w-4 h-4 mr-2 flex-shrink-0" />
                            <span className="text-sm">
                              Last visit: {formatDate(selectedPatient.lastVisit)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Health Records */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Health Records</h2>
                  <span className="text-sm text-gray-600">
                    {healthRecords.length} records found
                  </span>
                </div>

                {recordsLoading ? (
                  <div className="flex items-center justify-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  </div>
                ) : healthRecords.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No health records found</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {healthRecords.map((record) => (
                      <div key={record._id} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-medium text-gray-900">{record.title}</h3>
                            <div className="flex items-center mt-2 space-x-4">
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                <FileText className="w-3 h-3 mr-1" />
                                {record.recordType}
                              </span>
                              <span className="text-sm text-gray-600">
                                {formatDate(record.date)}
                              </span>
                              {record.doctor?.user?.name && (
                                <span className="text-sm text-gray-600">
                                  By Dr. {record.doctor.user.name}
                                </span>
                              )}
                            </div>
                            {record.description && (
                              <p className="text-gray-600 mt-3">{record.description}</p>
                            )}
                          </div>
                          {record.fileUrl && (
                            <a
                              href={`http://localhost:3000${record.fileUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-secondary text-sm"
                            >
                              View Document
                            </a>
                          )}
                        </div>
                        {record.tags && record.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-4">
                            {record.tags.map((tag, index) => (
                              <span
                                key={index}
                                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="card p-6 text-center">
              <Stethoscope className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Patient</h3>
              <p className="text-gray-600">
                Choose a patient from the list to view their health records
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PatientRecords