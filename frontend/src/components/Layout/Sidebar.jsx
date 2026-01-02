import React from 'react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import {
  Home,
  User,
  Users,
  Calendar,
  FileText,
  Stethoscope,
  PlusCircle,
  Activity,
  LogOut,
  ChevronRight
} from 'lucide-react'

const Sidebar = () => {
  const { user, logout } = useAuth()

  if (!user) return null

  const patientLinks = [
    { to: '/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/profile', icon: User, label: 'Profile' },
    { to: '/doctors', icon: Users, label: 'Doctors' },
    { to: '/book-appointment', icon: PlusCircle, label: 'Book Appointment' },
    { to: '/appointments', icon: Calendar, label: 'My Appointments' },
    { to: '/today-appointments', icon: Calendar, label: "Today's Appointments" },
    { to: '/health-records', icon: FileText, label: 'Health Records' },
  ]

  const doctorLinks = [
    { to: '/doctor/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/doctor/appointments', icon: Calendar, label: 'Appointments' },
    { to: '/doctor/patients', icon: Users, label: 'Patients' },
    { to: '/doctor/profile', icon: User, label: 'Profile' },
  ]

  const adminLinks = [
    { to: '/admin/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/admin/doctors', icon: Stethoscope, label: 'Doctors' },
    { to: '/admin/add-doctor', icon: PlusCircle, label: 'Add Doctor' },
    { to: '/admin/appointments', icon: Calendar, label: 'Appointments' },
    { to: '/admin/users', icon: Users, label: 'Users' },
  ]

  const links = user.role === 'admin' ? adminLinks :
    user.role === 'doctor' ? doctorLinks : patientLinks

  return (
    <div className="w-72 bg-white border-r border-slate-200 flex flex-col h-screen shadow-2xl z-20">
      <div className="p-8">
        <div className="flex items-center space-x-3 mb-2">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-xl shadow-lg shadow-blue-500/20">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-slate-900">
            Liven
          </span>
        </div>
        <div className="px-1">
          <span className="text-xs font-bold px-2 py-1 rounded-full bg-slate-100 text-slate-500 tracking-wide uppercase">
            {user.role} Portal
          </span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `group flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 font-medium ${isActive
                ? 'bg-blue-50 text-blue-600 shadow-sm'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            <div className="flex items-center gap-3">
              <link.icon className="w-5 h-5" />
              <span>{link.label}</span>
            </div>
            {/* Active Indicator Line */}
            <NavLink to={link.to}>
              {({ isActive }) => (
                isActive && <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
              )}
            </NavLink>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 m-4 bg-slate-50 rounded-2xl border border-slate-100">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{user.email}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="flex items-center w-full px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </button>
      </div>
    </div>
  )
}

export default Sidebar