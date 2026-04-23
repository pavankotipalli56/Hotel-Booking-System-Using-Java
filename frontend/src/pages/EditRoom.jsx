import React, { useState, useEffect } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import roomService from '../services/roomService'
import RoomForm from '../components/RoomForm'

const EditRoom = () => {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    roomNumber: '',
    roomType: '',
    pricePerNight: '',
    description: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    
    if (location.state?.room) {
      const room = location.state.room
      setFormData({
        roomNumber: room.roomNumber || '',
        roomType: room.roomType || '',
        pricePerNight: room.pricePerNight || '',
        description: room.description || ''
      })
    }
  }, [location.state])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const roomData = {
        roomNumber: formData.roomNumber.trim(),
        roomType: formData.roomType,
        pricePerNight: parseFloat(formData.pricePerNight),
        description: formData.description.trim() || null
      }

      await roomService.updateRoom(id, roomData)
      navigate('/admin/rooms')
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          'Failed to update room'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    navigate('/admin/rooms')
  }

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>Edit Room</h2>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="row justify-content-center">
        <div className="col-md-8">
          <RoomForm
            formData={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isLoading={isLoading}
            submitLabel="Update Room"
          />
        </div>
      </div>
    </div>
  )
}

export default EditRoom
