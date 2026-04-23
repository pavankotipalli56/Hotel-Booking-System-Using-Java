import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const couponApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

couponApi.interceptors.request.use(
  (config) => {
    
    let email = localStorage.getItem('userEmail')
    let password = localStorage.getItem('userPassword')
    if (email && password) {
      try {
        
        email = email.toLowerCase().trim()
        
        password = password.trim()
        const token = btoa(`${email}:${password}`)
        config.headers.Authorization = `Basic ${token}`
      } catch (e) {
        console.error('Error encoding auth token:', e)
      }
    } else {
      console.warn('Missing email or password for authentication')
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

couponApi.interceptors.response.use(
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

export const couponService = {
  createCoupon: async (code, discountType, discountValue, expiryDate) => {
    try {
      const response = await couponApi.post('/coupons/create', {
        code,
        discountType,
        discountValue,
        expiryDate
      })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to create coupon'
    }
  },

  getAllCoupons: async () => {
    try {
      const response = await couponApi.get('/coupons/all')
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to fetch coupons'
    }
  },

  getActiveCoupons: async () => {
    try {
      const response = await couponApi.get('/coupons/active')
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to fetch active coupons'
    }
  },

  getCouponById: async (id) => {
    try {
      const response = await couponApi.get(`/coupons/${id}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to fetch coupon'
    }
  },

  updateCoupon: async (id, code, discountType, discountValue, expiryDate) => {
    try {
      const response = await couponApi.put(`/coupons/update/${id}`, {
        code,
        discountType,
        discountValue,
        expiryDate
      })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to update coupon'
    }
  },

  deleteCoupon: async (id) => {
    try {
      const response = await couponApi.delete(`/coupons/delete/${id}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to delete coupon'
    }
  },

  applyCoupon: async (code, bookingAmount) => {
    try {
      const response = await couponApi.post('/coupons/apply', {
        code,
        bookingAmount
      })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to apply coupon'
    }
  }
}

export default couponService
