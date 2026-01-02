import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminAPI } from '../../services/api'
import DoctorForm from '../../components/Forms/DoctorForm'
import { ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

const AddDoctor = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (formData) => {
    setLoading(true)
    try {
      await adminAPI.addDoctor(formData)
      toast.success('Doctor added successfully!')
      navigate('/admin/doctors')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add doctor')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <button
          onClick={() => navigate('/admin/doctors')}
          className="group flex items-center text-slate-500 hover:text-slate-900 mb-4 transition-colors font-medium"
        >
          <div className="bg-white border border-slate-200 p-2 rounded-lg mr-2 group-hover:border-slate-400 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </div>
          Back to Doctors Checklist
        </button>
        <h1 className="text-3xl font-bold text-slate-900">Add New Doctor</h1>
        <p className="text-slate-500 mt-2">Onboard a new medical specialist to the platform</p>
      </div>

      <DoctorForm
        onSubmit={handleSubmit}
        loading={loading}
        isEdit={false}
      />
    </div>
  )
}

export default AddDoctor