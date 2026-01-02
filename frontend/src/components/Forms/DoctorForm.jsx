import React, { useState, useEffect } from 'react'
import { SPECIALIZATIONS, DAYS } from '../../utils/constants'
import { isValidEmail, isValidPhone } from '../../utils/helpers'
import { User, Mail, Lock, Phone as PhoneIcon, Award, DollarSign, Clock, FileText, CheckCircle } from 'lucide-react'

const DoctorForm = ({ initialData = {}, onSubmit, loading = false, isEdit = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    specialization: '',
    qualifications: '',
    experience: '',
    consultationFee: '',
    bio: '',
    isAvailable: true,
    availability: {
      monday: false, tuesday: false, wednesday: false, thursday: false, friday: false, saturday: false, sunday: false
    },
    workingHours: { start: '09:00', end: '17:00' }
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      const user = initialData.user || {}
      setFormData({
        name: user.name || '',
        email: user.email || '',
        password: '',
        phone: user.phone || '',
        specialization: initialData.specialization || '',
        qualifications: Array.isArray(initialData.qualifications) ? initialData.qualifications.join(', ') : '',
        experience: initialData.experience?.toString() || '',
        consultationFee: initialData.consultationFee?.toString() || '',
        bio: initialData.bio || '',
        isAvailable: initialData.isAvailable ?? true,
        availability: initialData.availability || { monday: false, tuesday: false, wednesday: false, thursday: false, friday: false, saturday: false, sunday: false },
        workingHours: initialData.workingHours || { start: '09:00', end: '17:00' }
      })
    }
  }, [initialData])

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!isEdit && !formData.email.trim()) newErrors.email = 'Email is required'
    else if (!isEdit && !isValidEmail(formData.email)) newErrors.email = 'Please enter a valid email'
    if (!isEdit && !formData.password) newErrors.password = 'Password is required'
    else if (!isEdit && formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
    else if (!isValidPhone(formData.phone)) newErrors.phone = 'Please enter a valid phone number'
    if (!formData.specialization) newErrors.specialization = 'Specialization is required'
    if (!formData.experience) newErrors.experience = 'Experience is required'
    else if (isNaN(formData.experience) || parseInt(formData.experience) < 0) newErrors.experience = 'Please enter a valid number'
    if (!formData.consultationFee) newErrors.consultationFee = 'Consultation fee is required'
    else if (isNaN(formData.consultationFee) || parseFloat(formData.consultationFee) < 0) newErrors.consultationFee = 'Please enter a valid amount'
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    if (type === 'checkbox') setFormData(prev => ({ ...prev, [name]: checked }))
    else setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleAvailabilityChange = (day, checked) => {
    setFormData(prev => ({ ...prev, availability: { ...prev.availability, [day]: checked } }))
  }

  const handleWorkingHoursChange = (field, value) => {
    setFormData(prev => ({ ...prev, workingHours: { ...prev.workingHours, [field]: value } }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateForm()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    const submitData = {
      ...formData,
      experience: parseInt(formData.experience),
      consultationFee: parseFloat(formData.consultationFee),
      qualifications: formData.qualifications.split(',').map(q => q.trim()).filter(q => q),
      availability: JSON.stringify(formData.availability),
      workingHours: JSON.stringify(formData.workingHours)
    }
    onSubmit(submitData)
  }

  const InputField = ({ label, name, type = 'text', icon: Icon, placeholder, disabled = false }) => (
    <div>
      <label className="block text-sm font-bold text-slate-700 mb-2">{label}</label>
      <div className="relative">
        {Icon && <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />}
        <input
          type={type}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          disabled={disabled}
          placeholder={placeholder}
          className={`w-full ${Icon ? 'pl-12' : 'pl-4'} pr-4 py-3 bg-slate-50 border ${errors[name] ? 'border-red-500' : 'border-slate-200'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
        />
      </div>
      {errors[name] && <p className="mt-1 text-sm text-red-500 font-medium">{errors[name]}</p>}
    </div>
  )

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Personal */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <User className="w-6 h-6 text-blue-500" /> Personal Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InputField label="Full Name" name="name" icon={User} placeholder="Dr. John Doe" />
            <InputField label="Email" name="email" type="email" icon={Mail} placeholder="doctor@hospital.com" disabled={isEdit} />
            {!isEdit && (
              <InputField label="Password" name="password" type="password" icon={Lock} placeholder="Create password" />
            )}
            <InputField label="Phone" name="phone" type="tel" icon={PhoneIcon} placeholder="+123 456 7890" />
          </div>
        </div>

        {/* Professional */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Award className="w-6 h-6 text-blue-500" /> Professional Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Specialization</label>
              <div className="relative">
                <select
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 bg-slate-50 border ${errors.specialization ? 'border-red-500' : 'border-slate-200'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none font-medium cursor-pointer`}
                >
                  <option value="">Select Specialization</option>
                  {SPECIALIZATIONS.map((spec) => (
                    <option key={spec} value={spec}>{spec}</option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
              </div>
              {errors.specialization && <p className="mt-1 text-sm text-red-500">{errors.specialization}</p>}
            </div>

            <InputField label="Qualifications" name="qualifications" icon={Award} placeholder="MBBS, MD (comma separated)" />
            <InputField label="Experience (Years)" name="experience" type="number" icon={Clock} placeholder="e.g. 10" />
            <InputField label="Consultation Fee (₹)" name="consultationFee" type="number" icon={DollarSign} placeholder="e.g. 500" />
          </div>
        </div>

        {/* Schedule */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-blue-500" /> Availability & Schedule
          </h3>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-4">Working Days</label>
              <div className="flex flex-wrap gap-3">
                {DAYS.map((day) => (
                  <label key={day.key} className={`flex-1 min-w-[100px] cursor-pointer group`}>
                    <input
                      type="checkbox"
                      checked={formData.availability[day.key]}
                      onChange={(e) => handleAvailabilityChange(day.key, e.target.checked)}
                      className="hidden"
                    />
                    <div className={`text-center p-3 rounded-xl border-2 transition-all ${formData.availability[day.key]
                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold'
                        : 'border-slate-100 bg-white text-slate-500 hover:border-slate-300'
                      }`}>
                      {day.label}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Start Time</label>
                <input
                  type="time"
                  value={formData.workingHours.start}
                  onChange={(e) => handleWorkingHoursChange('start', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">End Time</label>
                <input
                  type="time"
                  value={formData.workingHours.end}
                  onChange={(e) => handleWorkingHoursChange('end', e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-500" /> Additional Details
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Professional Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows="4"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 font-medium"
                placeholder="Brief description of experience and expertise..."
              />
            </div>

            <label className="flex items-center gap-3 p-4 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
              <input
                type="checkbox"
                name="isAvailable"
                checked={formData.isAvailable}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
              />
              <div>
                <span className="block font-bold text-slate-900">Available for Appointments</span>
                <span className="text-sm text-slate-500">Uncheck this if the doctor is on leave</span>
              </div>
            </label>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all hover:scale-105 active:scale-95 disabled:opacity-70 disabled:hover:scale-100 flex items-center gap-2"
          >
            {loading ? 'Processing...' : (
              <>
                <CheckCircle className="w-5 h-5" />
                {isEdit ? 'Update Details' : 'Register Doctor'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default DoctorForm