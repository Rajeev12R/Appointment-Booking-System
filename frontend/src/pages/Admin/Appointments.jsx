import React, { useState, useEffect } from 'react'
import { adminAPI } from '../../services/api'
import Table from '../../components/Common/Table'
import { Calendar, User, Stethoscope, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'
import { formatDate } from '../../utils/helpers'
import toast from 'react-hot-toast'

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    status: '',
    date: '',
  })

  useEffect(() => {
    fetchAppointments()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters])

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const response = await adminAPI.getAllAppointments(filters)
      setAppointments(response.data.data || [])
    } catch (error) {
      toast.error('Failed to load appointments')
    } finally {
      setLoading(false)
    }
  }

  const columns = [
    {
      key: 'date',
      title: 'Date & Time',
      sortable: true,
      render: (_, item) => (
        <div className="flex flex-col">
          <span className="font-bold text-slate-900">{formatDate(item.date)}</span>
          <span className="text-xs text-slate-500 flex items-center mt-1">
            <Clock className="w-3 h-3 mr-1" /> {item.timeSlot}
          </span>
        </div>
      )
    },
    {
      key: 'doctor',
      title: 'Doctor',
      render: (_, item) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 font-bold text-xs ring-2 ring-blue-100">
            {item.doctor?.user?.name?.charAt(0) || 'D'}
          </div>
          <div>
            <p className="font-bold text-slate-900">{item.doctor?.user?.name || '-'}</p>
            <p className="text-xs text-slate-500">{item.doctor?.specialization}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'patient',
      title: 'Patient',
      render: (_, item) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-600 font-bold text-xs ring-2 ring-green-100">
            {item.patient?.name?.charAt(0) || 'P'}
          </div>
          <div>
            <p className="font-bold text-slate-900">{item.patient?.name || '-'}</p>
            <p className="text-xs text-slate-500">{item.patient?.phone}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      render: (value) => {
        let color = 'bg-slate-100 text-slate-600'
        let Icon = AlertCircle

        if (value === 'confirmed') { color = 'bg-green-100 text-green-700'; Icon = CheckCircle }
        else if (value === 'pending') { color = 'bg-yellow-100 text-yellow-700'; Icon = Clock }
        else if (value === 'completed') { color = 'bg-blue-100 text-blue-700'; Icon = CheckCircle }
        else if (value === 'cancelled') { color = 'bg-red-100 text-red-700'; Icon = XCircle }

        return (
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider gap-1.5 ${color}`}>
            <Icon className="w-3 h-3" />
            {value}
          </span>
        )
      },
    },
  ]

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">All Appointments</h1>
        <p className="text-slate-500 mt-2">Monitor and manage all system appointments</p>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Filter by Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 font-medium appearance-none cursor-pointer"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Filter by Date
            </label>
            <input
              type="date"
              value={filters.date}
              onChange={(e) => setFilters({ ...filters, date: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 font-medium"
            />
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <Table
        columns={columns}
        data={appointments}
        loading={loading}
        emptyMessage="No appointments found matching your filters"
      />
    </div>
  )
}

export default AdminAppointments
