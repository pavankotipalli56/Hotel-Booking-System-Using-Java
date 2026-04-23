import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const bookingApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

bookingApi.interceptors.request.use(
  (config) => {
    
    let email = localStorage.getItem('userEmail')
    const password = localStorage.getItem('userPassword')
    if (email && password) {
      try {
        
        email = email.toLowerCase().trim()
        const token = btoa(`${email}:${password}`)
        config.headers.Authorization = `Basic ${token}`
      } catch (e) {
        console.error('Error encoding auth token:', e)
      }
    } else {
      console.warn('Missing email or password for authentication. Email:', email ? 'present' : 'missing', 'Password:', password ? 'present' : 'missing')
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

bookingApi.interceptors.response.use(
  (response) => response,
  (error) => {
    
    if (error.response?.status === 401) {
      console.error('Authentication failed - Invalid credentials. Please login again.')
      
      localStorage.removeItem('userRole')
      localStorage.removeItem('userEmail')
      localStorage.removeItem('userPassword')
      localStorage.removeItem('userName')
      
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export const bookingService = {
  createBooking: async (roomId, checkInDate, checkOutDate) => {
    try {
      const response = await bookingApi.post('/bookings/create', {
        roomId,
        checkInDate,
        checkOutDate
      })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to create booking'
    }
  },

  getMyBookings: async () => {
    try {
      const response = await bookingApi.get('/bookings/my-bookings')
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to fetch bookings'
    }
  },

  getAllBookings: async () => {
    try {
      const response = await bookingApi.get('/bookings/all')
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to fetch all bookings'
    }
  },

  cancelBooking: async (bookingCode) => {
    try {
      const response = await bookingApi.put(`/bookings/cancel/${bookingCode}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to cancel booking'
    }
  }
}

export default bookingService
