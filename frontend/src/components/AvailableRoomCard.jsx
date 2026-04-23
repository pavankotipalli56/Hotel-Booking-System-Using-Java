import React from 'react'
import { useNavigate } from 'react-router-dom'

const AvailableRoomCard = ({ room, checkInDate, checkOutDate }) => {
  const navigate = useNavigate()

  const handleBook = () => {
    
    if (!room || !room.roomId) {
      console.error('Room data is missing')
      alert('Room information is missing. Please try again.')
      return
    }

    if (!checkInDate || !checkOutDate) {
      console.error('Date information is missing')
      alert('Check-in and check-out dates are required. Please search again.')
      return
    }

    navigate('/user/book-room', {
      state: {
        room: room,
        checkInDate: checkInDate,
        checkOutDate: checkOutDate
      }
    })
  }

  return (
    <div className="card shadow mb-4">
      <div className="card-body">
        <div className="row align-items-center">
          <div className="col-md-8">
            <h5 className="card-title mb-3" style={{ color: '#1a4d7a' }}>
              Room {room.roomNumber}
            </h5>
            <div className="mb-2">
              <span className="badge bg-primary-custom me-2">
                <i className="bi bi-door-open me-1"></i>
                {room.roomType}
              </span>
            </div>
            <p className="text-muted mb-0">
              <i className="bi bi-info-circle me-2"></i>
              Available for booking
            </p>
          </div>
          <div className="col-md-4 text-end">
            <div className="mb-3">
              <h4 className="text-primary-custom mb-0">
                ₹{room.pricePerNight?.toFixed(2)}
              </h4>
              <small className="text-muted">per night</small>
            </div>
            <button
              className="btn btn-primary w-100"
              style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
              onClick={handleBook}
            >
              <i className="bi bi-calendar-check me-2"></i>
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AvailableRoomCard
