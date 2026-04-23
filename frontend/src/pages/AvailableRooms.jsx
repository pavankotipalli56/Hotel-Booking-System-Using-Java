import React, { useState, useEffect } from 'react'
import roomService from '../services/roomService'
import RoomTable from '../components/RoomTable'

const AvailableRooms = () => {
  const [rooms, setRooms] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    
    if (!userRole || !userEmail) {
      setError('Please login to view rooms')
      setIsLoading(false)
      setTimeout(() => {
        window.location.href = '/login'
      }, 2000)
      return
    }
    
    loadAvailableRooms()
  }, [])

  const loadAvailableRooms = async () => {
    setIsLoading(true)
    setError('')
    try {
      const data = await roomService.getAvailableRooms()
      setRooms(data)
      setError('') 
    } catch (err) {
      console.error('Error loading available rooms:', err)
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          err?.message ||
                          'Failed to load available rooms'
      setError(errorMessage)
      
      if (err?.response?.status === 401) {
        setError('Authentication failed. Please login again.')
        setTimeout(() => {
          
          localStorage.removeItem('userRole')
          localStorage.removeItem('userEmail')
          localStorage.removeItem('userPassword')
          localStorage.removeItem('userName')
          navigate('/login')
        }, 3000)
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>Available Rooms</h2>
        <p className="text-muted">Browse our selection of available rooms</p>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <RoomTable
          rooms={rooms}
          showActions={false}
        />
      )}
    </div>
  )
}

export default AvailableRooms
