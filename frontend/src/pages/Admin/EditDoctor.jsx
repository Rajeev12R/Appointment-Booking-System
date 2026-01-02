import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { adminAPI } from '../../services/api'
import DoctorForm from '../../components/Forms/DoctorForm'
import { ArrowLeft, Loader } from 'lucide-react'
import toast from 'react-hot-toast'

const EditDoctor = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    fetchDoctor()
  }, [id])

  const fetchDoctor = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getDoctors()
      const foundDoctor = response.data.data.find(d => d._id === id)

      if (foundDoctor) {
        setDoctor(foundDoctor)
      } else {
        toast.error('Doctor not found')
        navigate('/admin/doctors')
      }
    } catch (error) {
      toast.error('Failed to load doctor details')
      navigate('/admin/doctors')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (formData) => {
    setUpdating(true)
    try {
      await adminAPI.updateDoctor(id, formData)
      toast.success('Doctor updated successfully!')
      navigate('/admin/doctors')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update doctor')
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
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
          Back to Doctors
        </button>
        <h1 className="text-3xl font-bold text-slate-900">Edit Profile</h1>
        <p className="text-slate-500 mt-2">Update information for Dr. {doctor?.user?.name}</p>
      </div>

      {doctor ? (
        <DoctorForm
          initialData={doctor}
          onSubmit={handleSubmit}
          loading={updating}
          isEdit={true}
        />
      ) : (
        <div className="text-center py-12">
          <Loader className="w-16 h-16 text-slate-400 mx-auto mb-4" />
          <p className="text-slate-500 text-lg">Loading doctor details...</p>
        </div>
      )}
    </div>
  )
}

export default EditDoctor