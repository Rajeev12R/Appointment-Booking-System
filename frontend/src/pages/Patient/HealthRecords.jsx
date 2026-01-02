import React, { useState, useEffect } from 'react'
import { patientAPI, healthRecordAPI } from '../../services/api'
import {
  FileText,
  Upload,
  Download,
  Trash2,
  File,
  Image,
  Plus,
  Filter,
  X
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
    { value: 'prescription', label: 'Prescription', color: 'bg-green-100 text-green-700' },
    { value: 'lab_report', label: 'Lab Report', color: 'bg-blue-100 text-blue-700' },
    { value: 'diagnosis', label: 'Diagnosis', color: 'bg-purple-100 text-purple-700' },
    { value: 'other', label: 'Other', color: 'bg-slate-100 text-slate-700' }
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

  return (
    <div className="animate-in fade-in duration-500 text-slate-900">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Health Records</h1>
          <p className="text-slate-500 mt-2">Securely store and access your medical history</p>
        </div>
        <button
          onClick={() => setShowUploadForm(true)}
          className="btn-primary flex items-center gap-2 px-6 py-3 rounded-xl shadow-lg shadow-blue-500/30"
        >
          <Plus className="w-5 h-5" />
          <span className="font-bold">Upload Record</span>
        </button>
      </div>

      {/* Stats Summary */}
      {records.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {recordTypes.map(type => (
            <div key={type.value} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col items-center text-center">
              <span className={`text-xs font-bold uppercase tracking-wider mb-2 px-2 py-1 rounded-full ${type.color.replace('text-', 'bg-opacity-20 text-')}`}>{type.label}</span>
              <span className="text-2xl font-bold text-slate-900">{records.filter(r => r.recordType === type.value).length}</span>
            </div>
          ))}
        </div>
      )}

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 mb-8 flex flex-col md:flex-row gap-4 items-center">
        <div className="flex-1 flex items-center gap-3 w-full">
          <div className="p-2 bg-slate-50 rounded-lg">
            <Filter className="w-5 h-5 text-slate-400" />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none font-medium text-slate-700 focus:ring-0 cursor-pointer"
          >
            <option value="">All Record Types</option>
            {recordTypes.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>
        {filterType && (
          <button
            onClick={() => setFilterType('')}
            className="text-sm font-medium text-red-500 hover:text-red-600 px-4"
          >
            Clear Filter
          </button>
        )}
      </div>

      {/* Upload Modal */}
      {showUploadForm && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Upload Document</h2>
                  <p className="text-slate-500 text-sm mt-1">Add a new record to your history</p>
                </div>
                <button
                  onClick={() => setShowUploadForm(false)}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Record Title</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="e.g. Annual Blood Test"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Type</label>
                      <select
                        value={formData.recordType}
                        onChange={(e) => setFormData({ ...formData, recordType: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      >
                        {recordTypes.map((type) => (
                          <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Tags</label>
                      <input
                        type="text"
                        value={formData.tags}
                        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                        placeholder="e.g. urgent, cardio"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows="3"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                      placeholder="Add some notes..."
                    />
                  </div>

                  <div className="pt-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Attachment</label>
                    <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:bg-slate-50 transition-colors">
                      {formData.document ? (
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-3">
                            <File className="w-8 h-8" />
                          </div>
                          <p className="font-bold text-slate-900">{formData.document.name}</p>
                          <p className="text-sm text-slate-500 mt-1">{(formData.document.size / 1024 / 1024).toFixed(2)} MB</p>
                          <button
                            type="button"
                            onClick={() => setFormData({ ...formData, document: null })}
                            className="text-red-500 text-sm font-bold mt-3 hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-xl flex items-center justify-center mx-auto mb-3">
                            <Upload className="w-8 h-8" />
                          </div>
                          <p className="font-medium text-slate-900">Click to upload or drag and drop</p>
                          <p className="text-sm text-slate-500 mt-1">PDF, JPG, PNG up to 10MB</p>
                          <input
                            type="file"
                            onChange={handleFileChange}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                          />
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowUploadForm(false)}
                    className="flex-1 py-3.5 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="flex-1 py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 disabled:opacity-70"
                  >
                    {uploading ? 'Uploading...' : 'Save Record'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Records Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
        </div>
      ) : records.length === 0 ? (
        <div className="text-center py-24 bg-white rounded-3xl border border-slate-100 border-dashed">
          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <FileText className="w-10 h-10 text-slate-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">No records found</h3>
          <p className="text-slate-500 mt-2 mb-8">Upload your medical documents to keep them safe.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {records.map((record) => {
            const Icon = getFileIcon(record.fileUrl) === 'Image' ? Image : FileText
            const typeStyle = recordTypes.find(t => t.value === record.recordType) || recordTypes[3]

            return (
              <div key={record._id} className="group bg-white rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all p-5 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl ${typeStyle.color.replace('text-', 'bg-opacity-20 text-')}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {record.fileUrl && (
                      <a href={`http://localhost:3000${record.fileUrl}`} target="_blank" className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors">
                        <Download className="w-4 h-4" />
                      </a>
                    )}
                    <button onClick={() => handleDelete(record._id, record.title)} className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="font-bold text-slate-900 text-lg mb-1">{record.title}</h3>
                <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-1">{record.description || 'No description provided'}</p>

                <div className="space-y-3 pt-4 border-t border-slate-50">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Date</span>
                    <span className="font-medium text-slate-700">{formatDate(record.date)}</span>
                  </div>
                  {record.doctor?.user?.name && (
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-400">Doctor</span>
                      <span className="font-medium text-slate-700">Dr. {record.doctor.user.name}</span>
                    </div>
                  )}
                </div>

                {record.tags && record.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {record.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] font-bold uppercase tracking-wider bg-slate-50 text-slate-500 px-2 py-1 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default HealthRecords