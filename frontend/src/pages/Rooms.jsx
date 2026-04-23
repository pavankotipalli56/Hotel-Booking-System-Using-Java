import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import roomService from '../services/roomService'
import RoomTable from '../components/RoomTable'

const Rooms = () => {
  const [rooms, setRooms] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleteRoomId, setDeleteRoomId] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    loadRooms()
  }, [])

  const loadRooms = async () => {
    setIsLoading(true)
    setError('')
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    const userPassword = localStorage.getItem('userPassword')
    
    if (!userRole || !userEmail || !userPassword) {
      setError('Please login to access rooms')
      setIsLoading(false)
      setTimeout(() => {
        window.location.href = '/login'
      }, 2000)
      return
    }
    
    if (userRole !== 'ADMIN') {
      setError('Access denied. Admin privileges required.')
      setIsLoading(false)
      return
    }
    
    try {
      const data = await roomService.getAllRooms()
      setRooms(data)
      setError('') 
    } catch (err) {
      console.error('Error loading rooms:', err)
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          err?.message ||
                          'Failed to load rooms'
      setError(errorMessage)
      
      if (err?.response?.status === 401) {
        setError('Authentication failed. Please check your credentials and try logging in again.')
        
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (room) => {
    navigate(`/admin/rooms/edit/${room.id}`, { state: { room } })
  }

  const handleDelete = (room) => {
    setDeleteRoomId(room.id)
  }

  const confirmDelete = async () => {
    if (!deleteRoomId) return

    try {
      await roomService.deleteRoom(deleteRoomId)
      setDeleteRoomId(null)
      loadRooms()
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          'Failed to delete room'
      alert(errorMessage)
    }
  }

  const cancelDelete = () => {
    setDeleteRoomId(null)
  }

  return (
    <div className="container-fluid">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>Room Management</h2>
        <button
          className="btn btn-primary"
          style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
          onClick={() => navigate('/admin/rooms/add')}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add New Room
        </button>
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
          onEdit={handleEdit}
          onDelete={handleDelete}
          showActions={true}
        />
      )}

      {deleteRoomId && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button type="button" className="btn-close" onClick={cancelDelete}></button>
              </div>
              <div className="modal-body">
                <p>Are you sure you want to delete this room? This action cannot be undone.</p>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={cancelDelete}>
                  Cancel
                </button>
                <button type="button" className="btn btn-danger" onClick={confirmDelete}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Rooms
