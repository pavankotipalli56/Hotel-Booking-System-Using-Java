import React from 'react'
import { useNavigate } from 'react-router-dom'
import CancelRefundButton from './CancelRefundButton'
import DownloadInvoiceButton from './DownloadInvoiceButton'

const BookingTable = ({ bookings, showCustomerName = false, onCancel, onPay, isAdmin = false }) => {
  const navigate = useNavigate()
  const getStatusBadge = (status) => {
    if (status === 'CONFIRMED') {
      return <span className="badge bg-success">Confirmed</span>
    } else if (status === 'CANCELLED') {
      return <span className="badge bg-danger">Cancelled</span>
    }
    return <span className="badge bg-secondary">{status}</span>
  }

  if (!bookings || bookings.length === 0) {
    return (
      <div className="card shadow">
        <div className="card-body text-center py-5">
          <i className="bi bi-inbox" style={{ fontSize: '4rem', color: '#6c757d' }}></i>
          <h5 className="mt-3 text-muted">No Bookings Found</h5>
          <p className="text-muted">You don't have any bookings yet.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card shadow">
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead style={{ backgroundColor: '#f8f9fa' }}>
              <tr>
                <th>Booking Code</th>
                {showCustomerName && <th>Customer</th>}
                <th>Room Number</th>
                <th>Room Type</th>
                <th>Check-in</th>
                <th>Check-out</th>
                <th>Total Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.bookingCode}>
                  <td>
                    <strong>{booking.bookingCode}</strong>
                  </td>
                  {showCustomerName && (
                    <td>{booking.customerName || 'N/A'}</td>
                  )}
                  <td>{booking.roomNumber}</td>
                  <td>{booking.roomType}</td>
                  <td>{booking.checkInDate}</td>
                  <td>{booking.checkOutDate}</td>
                  <td>₹{booking.totalAmount?.toFixed(2) || '0.00'}</td>
                  <td>{getStatusBadge(booking.status)}</td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      
                      {(isAdmin || (booking.status === 'CONFIRMED' && booking.hasSuccessfulPayment === true)) && (
                        <DownloadInvoiceButton 
                          bookingCode={booking.bookingCode}
                          bookingStatus={booking.status}
                          hasSuccessfulPayment={booking.hasSuccessfulPayment}
                        />
                      )}
                        {onPay && booking.status !== 'CANCELLED' && !booking.hasSuccessfulPayment && (
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => {
                              if (onPay) {
                                onPay(booking)
                              } else {
                                navigate('/user/payment', {
                                  state: {
                                    bookingCode: booking.bookingCode,
                                    totalAmount: booking.totalAmount
                                  }
                                })
                              }
                            }}
                            title="Pay Now"
                          >
                            <i className="bi bi-credit-card me-1"></i>
                            Pay
                          </button>
                        )}
                        {booking.status === 'CONFIRMED' && booking.hasSuccessfulPayment && !isAdmin && (
                          <CancelRefundButton
                            bookingCode={booking.bookingCode}
                            onSuccess={() => {
                              if (onCancel) {
                                
                                window.location.reload()
                              }
                            }}
                          />
                        )}
                        {onCancel && booking.status === 'CONFIRMED' && !booking.hasSuccessfulPayment && (
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => onCancel(booking.bookingCode)}
                            title="Cancel Booking"
                          >
                            <i className="bi bi-x-circle me-1"></i>
                            Cancel
                          </button>
                        )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default BookingTable
