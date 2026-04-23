import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const dashboardApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

dashboardApi.interceptors.request.use(
  (config) => {
    
    let email = localStorage.getItem('userEmail')
    const password = localStorage.getItem('userPassword')
    if (email && password) {
      
      email = email.toLowerCase().trim()
      const token = btoa(`${email}:${password}`)
      config.headers.Authorization = `Basic ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

dashboardApi.interceptors.response.use(
  (response) => response,
  (error) => {
    
    if (error.response?.status === 401) {
      console.error('Authentication failed:', error.response?.data)
    }
    return Promise.reject(error)
  }
)

export const dashboardService = {
  getDashboardStats: async () => {
    try {
      const response = await dashboardApi.get('/admin/dashboard/stats')
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to fetch dashboard stats'
    }
  },

  getRecentBookings: async () => {
    try {
      const response = await dashboardApi.get('/admin/dashboard/recent-bookings')
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to fetch recent bookings'
    }
  }
}

export default dashboardService
