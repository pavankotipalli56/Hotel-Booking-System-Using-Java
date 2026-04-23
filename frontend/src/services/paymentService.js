import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const paymentApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

paymentApi.interceptors.request.use(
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

paymentApi.interceptors.response.use(
  (response) => response,
  (error) => {
    
    if (error.response?.status === 401) {
      console.error('Authentication failed:', error.response?.data)
    }
    return Promise.reject(error)
  }
)

export const paymentService = {
  initiatePayment: async (bookingCode, amount, paymentMethod) => {
    try {
      const response = await paymentApi.post('/payments/pay', {
        bookingCode,
        amount,
        paymentMethod
      })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to process payment'
    }
  },

  getAllPayments: async (status = null) => {
    try {
      const params = status ? { status } : {}
      const response = await paymentApi.get('/payments/all', { params })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to fetch payments'
    }
  }
}

export default paymentService
