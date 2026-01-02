import React, { createContext, useState, useEffect } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'

// Create and export the context
export const AuthContext = createContext({})

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await api.get('/auth/me')

      if (response.data.success) {
        setUser(response.data.data)
      } else {
        setUser(null)
      }
    } catch (error) {
      console.log('Not authenticated:', error.message)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      setUser(response.data.data)
      toast.success('Login successful')
      return { success: true, data: response.data.data }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed')
      return { success: false }
    }
  }

  const register = async (userData) => {
    try {
      const response = await api.post('/auth/register', userData)
      setUser(response.data.data)
      toast.success('Registration successful')
      return { success: true, data: response.data.data }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed')
      return { success: false }
    }
  }

  const logout = async () => {
    try {
      await api.post('/auth/logout')
      setUser(null)
      toast.success('Logged out successfully')
    } catch (error) {
      toast.error('Logout failed')
    }
  }

  const updateProfile = async (data) => {
    try {
      // Accept either a plain object or an existing FormData
      const formData = data instanceof FormData ? data : (() => {
        const fd = new FormData()
        Object.keys(data).forEach(key => {
          if (data[key] !== undefined) fd.append(key, data[key])
        })
        return fd
      })()

      const response = await api.put('/patients/profile', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      setUser(response.data.data)
      toast.success('Profile updated successfully')
      return { success: true }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed')
      return { success: false }
    }
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      updateProfile,
      checkAuth
    }}>
      {children}
    </AuthContext.Provider>
  )
}

// DO NOT export useAuth from here - keep it separate