import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const authApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export const authService = {
  login: async (email, password) => {
    try {
      const response = await authApi.post('/auth/login', {
        email,
        password
      })
      return response.data
    } catch (error) {
      const errorMessage = error.response?.data || error.message || 'Login failed'
      throw typeof errorMessage === 'string' ? errorMessage : JSON.stringify(errorMessage)
    }
  },

  register: async (name, email, password) => {
    try {
      const response = await authApi.post('/auth/register', {
        name,
        email,
        password
      })
      return response.data
    } catch (error) {
      const errorMessage = error.response?.data || error.message || 'Registration failed'
      throw typeof errorMessage === 'string' ? errorMessage : JSON.stringify(errorMessage)
    }
  }
}

export default authService
