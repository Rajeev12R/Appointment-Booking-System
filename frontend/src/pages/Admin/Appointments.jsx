import React, { useState, useEffect } from 'react'
import { adminAPI } from '../../services/api'
import Table from '../../components/Common/Table'
import { Calendar, User, Stethoscope } from 'lucide-react'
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
      title: 'Date',
      sortable: true,
      formatter: (value) => formatDate(value),
    },
    {
      key: 'timeSlot',
      title: 'Time',
      sortable: false,
    },
    {
      key: 'patient',
      title: 'Patient',
      render: (_, item) => item.patient?.name || '-',
    },
    {
      key: 'doctor',
      title: 'Doctor',
      render: (_, item) => item.doctor?.user?.name || '-',
    },
    {
      key: 'status',
      title: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'confirmed'
            ? 'bg-green-100 text-green-800'
            : value === 'pending'
            ? 'bg-yellow-100 text-yellow-800'
            : value === 'completed'
            ? 'bg-blue-100 text-blue-800'
            : value === 'cancelled'
            ? 'bg-red-100 text-red-800'
            : 'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      ),
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">All Appointments</h1>
        <p className="text-gray-600 mt-1">View and filter all system appointments</p>
      </div>

      {/* Filters */}
      <div className="card p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="input"
            >
              <option value="">All</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Date
            </label>
            <input
              type="date"
              value={filters.date}
              onChange={(e) => setFilters({ ...filters, date: e.target.value })}
              className="input"
            />
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <Table
        columns={columns}
        data={appointments}
        loading={loading}
        emptyMessage="No appointments found"
      />
    </div>
  )
}

export default AdminAppointments


