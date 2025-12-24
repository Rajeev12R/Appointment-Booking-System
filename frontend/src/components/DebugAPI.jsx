// src/components/DebugAPI.jsx
import React, { useState } from 'react'
import { patientAPI } from '../services/api'
import toast from 'react-hot-toast'

const DebugAPI = () => {
  const [debugResult, setDebugResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [endpoint, setEndpoint] = useState('/patient/doctors')

  const testAPI = async () => {
    setLoading(true)
    try {
      console.log(`Testing API: ${endpoint}...`)
      
      let response
      
      // Test different endpoints
      if (endpoint === '/patient/doctors') {
        response = await patientAPI.getDoctors()
      } else if (endpoint === '/patient/appointments') {
        response = await patientAPI.getAppointments()
      } else if (endpoint === '/patient/appointments/today') {
        response = await patientAPI.getTodayAppointments()
      } else if (endpoint === '/health-records') {
        response = await patientAPI.getHealthRecords()
      }
      
      console.log('API Response:', response)
      
      setDebugResult({
        success: true,
        status: response.status,
        statusText: response.statusText,
        data: response.data,
        url: response.config.url,
        method: response.config.method,
        headers: response.config.headers,
        baseURL: response.config.baseURL
      })
      
      toast.success(`API call successful! Status: ${response.status}`)
      
    } catch (error) {
      console.error('API Error Details:', error)
      
      setDebugResult({
        success: false,
        error: true,
        message: error.message,
        status: error.response?.status,
        statusText: error.response?.statusText,
        data: error.response?.data,
        url: error.config?.url,
        method: error.config?.method,
        headers: error.config?.headers,
        baseURL: error.config?.baseURL
      })
      
      toast.error(`API call failed: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const clearResults = () => {
    setDebugResult(null)
  }

  return (
    <div className="card p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">API Debug Tool</h2>
      
      <div className="space-y-4">
        {/* Endpoint Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Endpoint to Test
          </label>
          <select
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            className="input"
          >
            <option value="/patient/doctors">Get Doctors</option>
            <option value="/patient/appointments">Get Appointments</option>
            <option value="/patient/appointments/today">Get Today's Appointments</option>
            <option value="/health-records">Get Health Records</option>
          </select>
        </div>

        {/* Test Button */}
        <div className="flex gap-4">
          <button
            onClick={testAPI}
            disabled={loading}
            className="btn btn-primary flex items-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Testing...
              </>
            ) : 'Test API Call'}
          </button>
          
          <button
            onClick={clearResults}
            className="btn btn-secondary"
          >
            Clear Results
          </button>
        </div>

        {/* Debug Results */}
        {debugResult && (
          <div className="mt-4 border rounded-lg overflow-hidden">
            <div className={`p-3 font-medium ${debugResult.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {debugResult.success ? '✅ API Call Successful' : '❌ API Call Failed'}
            </div>
            
            <div className="p-4 bg-gray-50">
              <div className="space-y-4">
                {/* Basic Info */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Request Info</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">URL:</span>
                      <div className="font-mono text-xs break-all">{debugResult.url}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Method:</span>
                      <div className="font-mono">{debugResult.method}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Status:</span>
                      <span className={`font-semibold ${debugResult.success ? 'text-green-600' : 'text-red-600'}`}>
                        {debugResult.status} {debugResult.statusText}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-600">Base URL:</span>
                      <div className="font-mono text-xs break-all">{debugResult.baseURL}</div>
                    </div>
                  </div>
                </div>

                {/* Headers */}
                {debugResult.headers && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Headers</h4>
                    <pre className="text-xs bg-gray-100 p-2 rounded overflow-auto">
                      {JSON.stringify(debugResult.headers, null, 2)}
                    </pre>
                  </div>
                )}

                {/* Response Data */}
                {debugResult.data && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {debugResult.success ? 'Response Data' : 'Error Data'}
                    </h4>
                    <pre className="text-xs bg-gray-100 p-2 rounded overflow-auto max-h-64">
                      {JSON.stringify(debugResult.data, null, 2)}
                    </pre>
                  </div>
                )}

                {/* Error Message */}
                {debugResult.message && !debugResult.success && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Error Message</h4>
                    <div className="text-red-600 font-mono text-sm">
                      {debugResult.message}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Current Token Info */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className="font-semibold text-gray-900 mb-2">Authentication Info</h4>
        <div className="space-y-2 text-sm">
          <div>
            <span className="text-gray-600">Token in localStorage:</span>
            <div className="font-mono text-xs break-all bg-gray-100 p-2 rounded mt-1">
              {localStorage.getItem('token') || 'No token found'}
            </div>
          </div>
          <div>
            <span className="text-gray-600">User ID:</span>
            <div className="font-mono">
              {localStorage.getItem('userId') || 'No user ID found'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DebugAPI