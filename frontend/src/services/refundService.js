import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const refundApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

refundApi.interceptors.request.use(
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

refundApi.interceptors.response.use(
  (response) => response,
  (error) => {
    
    if (error.response?.status === 401) {
      console.error('Authentication failed:', error.response?.data)
    }
    return Promise.reject(error)
  }
)

export const refundService = {
  cancelAndRefund: async (bookingCode) => {
    try {
      const response = await refundApi.put(`/refund/cancel/${bookingCode}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to process refund'
    }
  }
}

export default refundService
