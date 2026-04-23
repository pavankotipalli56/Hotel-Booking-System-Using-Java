import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const invoiceApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  responseType: 'blob' 
})

invoiceApi.interceptors.request.use(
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

invoiceApi.interceptors.response.use(
  (response) => response,
  (error) => {
    
    if (error.response?.data instanceof Blob) {
      error.response.data.text().then(text => {
        try {
          const errorData = JSON.parse(text)
          error.response.data = errorData
        } catch (e) {
          error.response.data = { message: text || 'Failed to download invoice' }
        }
      })
    }
    if (error.response?.status === 401) {
      console.error('Authentication failed:', error.response?.data)
    }
    return Promise.reject(error)
  }
)

export const invoiceService = {
  downloadInvoice: async (bookingCode) => {
    try {
      const response = await invoiceApi.get(`/invoice/download/${bookingCode}`, {
        responseType: 'blob'
      })
      
      const blob = new Blob([response.data], { type: 'application/pdf' })
      
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `invoice_${bookingCode}.pdf`)
      document.body.appendChild(link)
      link.click()
      
      link.remove()
      window.URL.revokeObjectURL(url)
      
      return true
    } catch (error) {
      
      if (error.response?.data instanceof Blob) {
        const text = await error.response.data.text()
        try {
          const errorData = JSON.parse(text)
          const errorMsg = errorData.message || errorData.error || 'Failed to download invoice'
          throw new Error(errorMsg)
        } catch (e) {
          throw new Error(text || 'Failed to download invoice')
        }
      }
      
      if (typeof error.response?.data === 'string') {
        throw new Error(error.response.data)
      }
      
      if (error.response?.data?.message || error.response?.data?.error) {
        throw new Error(error.response.data.message || error.response.data.error)
      }
      
      if (error.response?.status === 400) {
        throw new Error('Invoice can only be generated for confirmed bookings with successful payment')
      }
      if (error.response?.status === 401) {
        throw new Error('Authentication required. Please login again.')
      }
      if (error.response?.status === 403) {
        throw new Error('You are not authorized to download this invoice')
      }
      throw new Error(error.message || 'Failed to download invoice')
    }
  }
}

export default invoiceService
