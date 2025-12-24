import React, { useState, useEffect } from 'react'
import { patientAPI, healthRecordAPI } from '../../services/api'
import {
  FileText,
  Upload,
  Download,
  Trash2,
  File,
  Image,
  FileType,
  Plus,
  Filter
} from 'lucide-react'
import toast from 'react-hot-toast'
import { formatDate, getRecordTypeLabel, getFileIcon } from '../../utils/helpers'

const HealthRecords = () => {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [filterType, setFilterType] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    recordType: 'prescription',
    tags: '',
    document: null
  })

  const recordTypes = [
    { value: 'prescription', label: 'Prescription' },
    { value: 'lab_report', label: 'Lab Report' },
    { value: 'diagnosis', label: 'Diagnosis' },
    { value: 'other', label: 'Other' }
  ]

  useEffect(() => {
    fetchRecords()
  }, [filterType])

  const fetchRecords = async () => {
    try {
      setLoading(true)
      const params = filterType ? { recordType: filterType } : {}
      const response = await patientAPI.getHealthRecords(params)
      setRecords(response.data.data || [])
    } catch (error) {
      toast.error('Failed to load health records')
    } finally {
      setLoading(false)
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData(prev => ({ ...prev, document: file }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.title || !formData.recordType) {
      toast.error('Please fill all required fields')
      return
    }

    setUploading(true)
    try {
      const data = new FormData()
      data.append('title', formData.title)
      data.append('description', formData.description)
      data.append('recordType', formData.recordType)
      if (formData.tags) data.append('tags', formData.tags)
      if (formData.document) data.append('document', formData.document)

      await healthRecordAPI.uploadRecord(data)

      toast.success('Health record uploaded successfully')
      setShowUploadForm(false)
      setFormData({
        title: '',
        description: '',
        recordType: 'prescription',
        tags: '',
        document: null
      })
      fetchRecords()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload record')
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return

    try {
      await healthRecordAPI.deleteRecord(id)
      toast.success('Health record deleted successfully')
      fetchRecords()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete record')
    }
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
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Health Records</h1>
            <p className="text-gray-600 mt-1">Upload and manage your medical documents</p>
          </div>
          <button
            onClick={() => setShowUploadForm(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Upload Record
          </button>
        </div>
      </div>

      {/* Upload Form Modal */}
      {showUploadForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Upload Health Record</h2>
                <button
                  onClick={() => setShowUploadForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="input"
                    placeholder="e.g., Blood Test Report, ECG Results"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows="3"
                    className="input"
                    placeholder="Describe this health record..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Record Type *
                    </label>
                    <select
                      value={formData.recordType}
                      onChange={(e) => setFormData({ ...formData, recordType: e.target.value })}
                      className="input"
                      required
                    >
                      {recordTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tags
                    </label>
                    <input
                      type="text"
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      className="input"
                      placeholder="e.g., blood-test, ecg, annual"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Separate tags with commas
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Document (Optional)
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                    {formData.document ? (
                      <div>
                        <File className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                        <p className="font-medium text-gray-900">{formData.document.name}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          {(formData.document.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, document: null })}
                          className="text-red-600 text-sm mt-2 hover:text-red-700"
                        >
                          Remove file
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600 mb-2">
                          Drag & drop your file here or
                        </p>
                        <label className="btn btn-secondary cursor-pointer">
                          <input
                            type="file"
                            onChange={handleFileChange}
                            className="hidden"
                            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                          />
                          Browse Files
                        </label>
                        <p className="text-xs text-gray-500 mt-3">
                          PDF, JPG, PNG, DOC up to 10MB
                        </p>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => setShowUploadForm(false)}
                    className="btn btn-secondary"
                    disabled={uploading}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="btn btn-primary"
                  >
                    {uploading ? (
                      <div className="flex items-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Uploading...
                      </div>
                    ) : 'Upload Record'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="card p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1 flex items-center gap-4">
            <div className="flex items-center text-gray-600">
              <Filter className="w-4 h-4 mr-2" />
              <span className="text-sm">Filter by type:</span>
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="input"
            >
              <option value="">All Types</option>
              {recordTypes.map((type) => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </div>
          <button
            onClick={() => setFilterType('')}
            className="btn btn-secondary"
          >
            Clear Filter
          </button>
        </div>
      </div>

      {/* Records List */}
      {records.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No health records found</h3>
          <p className="text-gray-600 mb-4">
            {filterType
              ? `No ${getRecordTypeLabel(filterType)} records found`
              : 'Upload your first health record to get started'}
          </p>
          <button
            onClick={() => setShowUploadForm(true)}
            className="btn btn-primary"
          >
            <Upload className="w-4 h-4 mr-2" />
            Upload Your First Record
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {records.map((record) => {
            const Icon = getFileIcon(record.fileUrl) === 'Image' ? Image : FileText

            return (
              <div key={record._id} className="card p-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg ${record.recordType === 'prescription' ? 'bg-green-100' :
                        record.recordType === 'lab_report' ? 'bg-blue-100' :
                          record.recordType === 'diagnosis' ? 'bg-purple-100' :
                            'bg-gray-100'
                      }`}>
                      <Icon className={`w-6 h-6 ${record.recordType === 'prescription' ? 'text-green-600' :
                          record.recordType === 'lab_report' ? 'text-blue-600' :
                            record.recordType === 'diagnosis' ? 'text-purple-600' :
                              'text-gray-600'
                        }`} />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{record.title}</h3>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {getRecordTypeLabel(record.recordType)}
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
                      {record.tags && record.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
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
                  </div>

                  <div className="flex items-center space-x-2">
                    {record.fileUrl && (
                      <a
                        href={`http://localhost:3000${record.fileUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Download"
                      >
                        <Download className="w-5 h-5" />
                      </a>
                    )}
                    <button
                      onClick={() => handleDelete(record._id, record.title)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Statistics */}
      {records.length > 0 && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card p-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg mr-3">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Records</p>
                <p className="text-xl font-bold text-gray-900">{records.length}</p>
              </div>
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg mr-3">
                <FileText className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Prescriptions</p>
                <p className="text-xl font-bold text-gray-900">
                  {records.filter(r => r.recordType === 'prescription').length}
                </p>
              </div>
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg mr-3">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Lab Reports</p>
                <p className="text-xl font-bold text-gray-900">
                  {records.filter(r => r.recordType === 'lab_report').length}
                </p>
              </div>
            </div>
          </div>
          <div className="card p-4">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg mr-3">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Diagnoses</p>
                <p className="text-xl font-bold text-gray-900">
                  {records.filter(r => r.recordType === 'diagnosis').length}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HealthRecords