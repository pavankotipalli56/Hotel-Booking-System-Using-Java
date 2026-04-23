import React from 'react'

export const StatCard = ({ title, value, icon, color = 'primary', trend, trendValue }) => {
  return (
    <div className="card hover-lift scale-in mb-4">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h6 className="text-secondary-custom text-uppercase mb-2 small">{title}</h6>
            <h3 className="mb-0 fw-bold">{value}</h3>
            {trend && (
              <small className={`text-${trend === 'up' ? 'success' : 'danger'}`}>
                <i className={`bi bi-arrow-${trend === 'up' ? 'up' : 'down'}`}></i>
                {trendValue}
              </small>
            )}
          </div>
          <div className={`bg-${color}-custom text-light rounded-circle p-3`} style={{ width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className={`bi ${icon} fs-4`}></i>
          </div>
        </div>
      </div>
    </div>
  )
}

export const RoomCard = ({ room, onBook }) => {
  return (
    <div className="card hover-lift scale-in mb-4">
      <div className="card-img-top bg-secondary-custom" style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <i className="bi bi-image text-light" style={{ fontSize: '4rem' }}></i>
      </div>
      <div className="card-body">
        <h5 className="card-title">{room.name || 'Room Name'}</h5>
        <p className="card-text text-secondary">{room.description || 'Room description'}</p>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <span className="badge bg-primary-custom me-2">
              <i className="bi bi-people me-1"></i>
              {room.capacity || 2} Guests
            </span>
            <span className="badge bg-secondary-custom">
              <i className="bi bi-currency-exchange me-1"></i>
              ₹{room.price || 0}/night
            </span>
          </div>
        </div>
        {onBook && (
          <button className="btn btn-primary w-100" onClick={() => onBook(room)}>
            Book Now
          </button>
        )}
      </div>
    </div>
  )
}

export const BookingCard = ({ booking, onView, onCancel }) => {
  return (
    <div className="card hover-lift scale-in mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
          <div>
            <h6 className="card-title mb-2">{booking.roomName || 'Room Name'}</h6>
            <p className="text-secondary small mb-1">
              <i className="bi bi-calendar me-1"></i>
              {booking.checkIn || 'Check-in Date'} - {booking.checkOut || 'Check-out Date'}
            </p>
            <p className="text-secondary small mb-1">
              <i className="bi bi-people me-1"></i>
              {booking.guests || 1} Guest(s)
            </p>
            <span className={`badge bg-${booking.status === 'confirmed' ? 'success' : booking.status === 'pending' ? 'warning' : 'danger'}`}>
              {booking.status || 'Pending'}
            </span>
          </div>
          <div className="text-end">
            <h5 className="text-primary-custom mb-2">₹{booking.total || 0}</h5>
            {onView && (
              <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onView(booking)}>
                View
              </button>
            )}
            {onCancel && booking.status !== 'cancelled' && (
              <button className="btn btn-sm btn-outline-danger" onClick={() => onCancel(booking)}>
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
