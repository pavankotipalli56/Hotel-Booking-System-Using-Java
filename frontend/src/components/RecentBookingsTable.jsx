import React from 'react'

const RecentBookingsTable = ({ bookings }) => {
  const getStatusBadge = (status) => {
    if (status === 'CONFIRMED') {
      return <span className="badge bg-success">Confirmed</span>
    } else if (status === 'CANCELLED') {
      return <span className="badge bg-danger">Cancelled</span>
    }
    return <span className="badge bg-secondary">{status}</span>
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch (e) {
      return dateString
    }
  }

  if (!bookings || bookings.length === 0) {
    return (
      <div className="card shadow">
        <div className="card-body text-center py-5">
          <i className="bi bi-inbox" style={{ fontSize: '4rem', color: '#6c757d' }}></i>
          <h5 className="mt-3 text-muted">No Recent Bookings</h5>
          <p className="text-muted">No bookings found.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card shadow">
      <div className="card-header" style={{ backgroundColor: '#1a4d7a', color: '#ffffff' }}>
        <h5 className="mb-0">Recent Bookings</h5>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead style={{ backgroundColor: '#f8f9fa' }}>
              <tr>
                <th>Booking Code</th>
                <th>Customer Name</th>
                <th>Room Number</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.bookingCode}>
                  <td>
                    <strong>{booking.bookingCode}</strong>
                  </td>
                  <td>{booking.customerName || 'N/A'}</td>
                  <td>{booking.roomNumber}</td>
                  <td>₹{booking.amount?.toFixed(2) || '0.00'}</td>
                  <td>{getStatusBadge(booking.status)}</td>
                  <td>{formatDate(booking.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default RecentBookingsTable
