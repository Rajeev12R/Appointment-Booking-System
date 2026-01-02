import React from 'react'
import { useAuth } from '../../hooks/useAuth'
import { Bell, Search } from 'lucide-react'

const Header = () => {
  const { user } = useAuth()

  if (!user) return null

  return (
    <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200 px-8 py-5 sticky top-0 z-10 transition-all">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Welcome back, {user.name.split(' ')[0]} 👋
          </h2>
          <p className="text-sm text-slate-500 mt-1">Here's what's happening with your account today.</p>
        </div>

        <div className="flex items-center space-x-6">
          {/* Search Bar - Visual Only */}
          <div className="hidden md:flex items-center bg-slate-50 border border-slate-200 rounded-full px-4 py-2.5 w-64 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all">
            <Search className="w-4 h-4 text-slate-400 mr-2" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent border-none outline-none text-sm text-slate-700 w-full placeholder:text-slate-400"
            />
          </div>

          <button className="relative p-2.5 text-slate-500 hover:bg-slate-50 hover:text-blue-600 rounded-full transition-colors border border-transparent hover:border-slate-100">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header