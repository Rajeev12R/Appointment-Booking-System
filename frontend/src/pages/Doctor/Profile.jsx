import React, { useState, useEffect } from 'react'
import { doctorAPI } from '../../services/api'
import { Camera, User, Phone, MapPin, Award, DollarSign, Briefcase, Save, Mail } from 'lucide-react'
import toast from 'react-hot-toast'

const DoctorProfile = () => {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    bio: '',
    consultationFee: '',
    experience: '',
    specialization: '',
    profilePicture: null,
  })
  const [previewUrl, setPreviewUrl] = useState(null)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const response = await doctorAPI.getProfile()
      const data = response.data.data
      setProfile(data)
      setFormData({
        name: data.user?.name || '',
        phone: data.user?.phone || '',
        address: data.user?.address || '',
        bio: data.bio || '',
        consultationFee: data.consultationFee?.toString() || '',
        experience: data.experience?.toString() || '',
        specialization: data.specialization || '',
        profilePicture: null,
      })
      if (data.user?.profilePicture) {
        setPreviewUrl(data.user.profilePicture.startsWith('/uploads') ? `http://localhost:3000${data.user.profilePicture}` : data.user.profilePicture)
      }
    } catch (error) {
      toast.error('Failed to load profile')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFormData(prev => ({ ...prev, profilePicture: file }))
      const reader = new FileReader()
      reader.onloadend = () => setPreviewUrl(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)

    try {
      const data = new FormData()
      data.append('name', formData.name)
      data.append('phone', formData.phone)
      data.append('address', formData.address)
      data.append('bio', formData.bio)
      if (formData.consultationFee) data.append('consultationFee', formData.consultationFee)
      if (formData.experience) data.append('experience', formData.experience)
      if (formData.specialization) data.append('specialization', formData.specialization)
      if (formData.profilePicture) data.append('profilePicture', formData.profilePicture)

      await doctorAPI.updateProfile(data)
      toast.success('Profile updated successfully')
      fetchProfile()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Doctor Profile</h1>
        <p className="text-slate-500 mt-2">Manage your professional details and public appearance</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden sticky top-24">
            <div className="h-32 bg-gradient-to-br from-blue-600 to-indigo-600"></div>
            <div className="px-6 pb-6 text-center">
              <div className="relative -mt-16 mb-4 inline-block">
                <div className="w-32 h-32 rounded-full border-4 border-white bg-slate-100 shadow-lg overflow-hidden flex items-center justify-center group relative">
                  {previewUrl ? (
                    <img src={previewUrl} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl font-bold text-slate-300">{formData.name.charAt(0)}</span>
                  )}
                  <label className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera className="w-8 h-8 text-white" />
                    <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  </label>
                </div>
              </div>

              <h2 className="text-xl font-bold text-slate-900">{formData.name || 'Your Name'}</h2>
              <p className="text-blue-600 font-medium">{formData.specialization || 'Specialization'}</p>

              <div className="mt-6 space-y-3 pt-6 border-t border-slate-50">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Experience</span>
                  <span className="font-bold text-slate-900">{formData.experience || 0} years</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Consultation Fee</span>
                  <span className="font-bold text-slate-900">₹{formData.consultationFee || 0}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Section 1 */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-500" /> Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium" required />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Phone</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium" required />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Clinic Address</label>
                    <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium" />
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-100"></div>

              {/* Section 2 */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-blue-500" /> Professional Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Specialization</label>
                    <input type="text" name="specialization" value={formData.specialization} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium" placeholder="e.g. Cardiology" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Experience (Years)</label>
                    <input type="number" name="experience" value={formData.experience} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium" min="0" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Consultation Fee (₹)</label>
                    <input type="number" name="consultationFee" value={formData.consultationFee} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium" min="0" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Bio</label>
                    <textarea name="bio" value={formData.bio} onChange={handleChange} rows="4" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium" placeholder="Brief description of your background..."></textarea>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-8 py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 disabled:opacity-70 flex items-center gap-2"
                >
                  {saving ? (
                    'Saving Changes...'
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Save Profile
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorProfile
