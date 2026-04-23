import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

const roomApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

roomApi.interceptors.request.use(
  (config) => {
    
    let email = localStorage.getItem('userEmail')
    const password = localStorage.getItem('userPassword')
    if (email && password) {
      
      email = email.toLowerCase().trim()
      
      const token = btoa(`${email}:${password}`)
      config.headers.Authorization = `Basic ${token}`
      config.auth = {
        username: email,
        password: password
      }
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

roomApi.interceptors.response.use(
  (response) => response,
  (error) => {
    
    if (error.response?.status === 401) {
      console.error('Authentication failed:', error.response?.data)
      
    }
    return Promise.reject(error)
  }
)

export const roomService = {
  getAllRooms: async () => {
    try {
      const response = await roomApi.get('/rooms/all')
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to fetch rooms'
    }
  },

  getAvailableRooms: async () => {
    try {
      const response = await roomApi.get('/rooms/available')
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to fetch available rooms'
    }
  },

  addRoom: async (roomData) => {
    try {
      const response = await roomApi.post('/rooms/add', roomData)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to add room'
    }
  },

  updateRoom: async (id, roomData) => {
    try {
      const response = await roomApi.put(`/rooms/update/${id}`, roomData)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to update room'
    }
  },

  deleteRoom: async (id) => {
    try {
      const response = await roomApi.delete(`/rooms/delete/${id}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error.message || 'Failed to delete room'
    }
  }
}

export default roomService
