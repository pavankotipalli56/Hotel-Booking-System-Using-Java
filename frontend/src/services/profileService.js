import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const profileApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

profileApi.interceptors.request.use(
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

profileApi.interceptors.response.use(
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

export const profileService = {
  getProfile: async () => {
    try {
      const response = await profileApi.get('/profile/me')
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to fetch profile'
    }
  },

  updateProfile: async (name) => {
    try {
      const response = await profileApi.put('/profile/update', { name })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to update profile'
    }
  },

  changePassword: async (oldPassword, newPassword) => {
    try {
      const response = await profileApi.put('/profile/change-password', {
        oldPassword,
        newPassword
      })
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to change password'
    }
  }
}

export default profileService
