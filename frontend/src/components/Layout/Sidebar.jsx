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
  BarChart3,
  Settings,
  LogOut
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
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-bold text-gray-800">Hospital Booking</h1>
        <p className="text-sm text-gray-600 mt-1">{user.role.toUpperCase()}</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : 'text-gray-700'}`
            }
          >
            <link.icon className="w-5 h-5" />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={logout}
          className="sidebar-link text-gray-700 w-full justify-center"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar