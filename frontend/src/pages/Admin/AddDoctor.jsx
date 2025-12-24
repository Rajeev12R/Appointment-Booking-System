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
    <div>
      <div className="mb-8">
        <button
          onClick={() => navigate('/admin/doctors')}
          className="flex items-center text-blue-600 hover:text-blue-700 mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Doctors
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Add New Doctor</h1>
        <p className="text-gray-600 mt-1">Register a new doctor to the system</p>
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