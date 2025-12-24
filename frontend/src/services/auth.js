import api from './api'
import toast from 'react-hot-toast'

export const authService = {
  // Login user
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password })
      return {
        success: true,
        data: response.data.data
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed'
      }
    }
  },

  // Register patient
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData)
      return {
        success: true,
        data: response.data.data
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Registration failed'
      }
    }
  },

  // Get current user
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me')
      return {
        success: true,
        data: response.data.data
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to get user'
      }
    }
  },

  // Logout user
  logout: async () => {
    try {
      await api.post('/auth/logout')
      return { success: true }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Logout failed'
      }
    }
  },

  // Update patient profile
  updateProfile: async (formData) => {
    try {
      const response = await api.put('/patients/profile', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      return {
        success: true,
        data: response.data.data
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Failed to update profile'
      }
    }
  },

  // Check if user is authenticated
  isAuthenticated: async () => {
    try {
      await api.get('/auth/me')
      return true
    } catch (error) {
      return false
    }
  },

  // Handle API errors
  handleApiError: (error) => {
    const message = error.response?.data?.message || 'Something went wrong'
    toast.error(message)
    return { success: false, message }
  }
}