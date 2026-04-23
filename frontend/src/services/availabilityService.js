import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const availabilityApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

availabilityApi.interceptors.request.use(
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

availabilityApi.interceptors.response.use(
  (response) => response,
  (error) => {
    
    if (error.response?.status === 401) {
      console.error('Authentication failed:', error.response?.data)
    }
    return Promise.reject(error)
  }
)

export const availabilityService = {
  searchAvailableRooms: async (checkInDate, checkOutDate, roomType = null) => {
    try {
      const requestData = {
        checkInDate,
        checkOutDate,
        roomType: roomType && roomType !== 'ALL' ? roomType : null
      }
      
      const response = await availabilityApi.post('/availability/search', requestData)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to search available rooms'
    }
  }
}

export default availabilityService
