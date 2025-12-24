import React from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

// Layout wraps the page content passed as children from routes.
// We are not using nested routes with <Outlet /> here.
const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default Layout