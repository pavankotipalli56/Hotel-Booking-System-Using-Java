import React from 'react'

const BookingForm = ({ room, checkInDate, checkOutDate, onSubmit, isLoading, error }) => {
  
  const calculateDays = () => {
    if (!checkInDate || !checkOutDate) return 0
    const checkIn = new Date(checkInDate)
    const checkOut = new Date(checkOutDate)
    const diffTime = Math.abs(checkOut - checkIn)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  const calculateTotal = () => {
    const days = calculateDays()
    return days * (room?.pricePerNight || 0)
  }

  return (
    <div className="card shadow">
      <div className="card-header" style={{ backgroundColor: '#1a4d7a', color: '#ffffff' }}>
        <h5 className="mb-0">Confirm Booking</h5>
      </div>
      <div className="card-body p-4">
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <div className="mb-4">
          <h6 className="text-muted mb-3">Room Details</h6>
          <div className="row mb-2">
            <div className="col-4">
              <strong>Room Number:</strong>
            </div>
            <div className="col-8">
              {room?.roomNumber || 'N/A'}
            </div>
          </div>
          <div className="row mb-2">
            <div className="col-4">
              <strong>Room Type:</strong>
            </div>
            <div className="col-8">
              {room?.roomType || 'N/A'}
            </div>
          </div>
          <div className="row mb-2">
            <div className="col-4">
              <strong>Price Per Night:</strong>
            </div>
            <div className="col-8">
              ₹{room?.pricePerNight?.toFixed(2) || '0.00'}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h6 className="text-muted mb-3">Booking Details</h6>
          <div className="row mb-2">
            <div className="col-4">
              <strong>Check-in Date:</strong>
            </div>
            <div className="col-8">
              {checkInDate || 'N/A'}
            </div>
          </div>
          <div className="row mb-2">
            <div className="col-4">
              <strong>Check-out Date:</strong>
            </div>
            <div className="col-8">
              {checkOutDate || 'N/A'}
            </div>
          </div>
          <div className="row mb-2">
            <div className="col-4">
              <strong>Number of Nights:</strong>
            </div>
            <div className="col-8">
              {calculateDays()} night{calculateDays() !== 1 ? 's' : ''}
            </div>
          </div>
        </div>

        <div className="mb-4 p-3" style={{ backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
          <div className="row">
            <div className="col-6">
              <strong>Total Amount:</strong>
            </div>
            <div className="col-6 text-end">
              <h5 className="mb-0 text-primary">₹{calculateTotal().toFixed(2)}</h5>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-primary w-100"
          style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
          onClick={onSubmit}
          disabled={isLoading || !room || !checkInDate || !checkOutDate}
        >
          {isLoading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2"></span>
              Processing...
            </>
          ) : (
            <>
              <i className="bi bi-check-circle me-2"></i>
              Confirm Booking
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default BookingForm
