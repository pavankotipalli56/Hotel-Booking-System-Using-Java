import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const RefundStatus = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { refund } = location.state || {}

  useEffect(() => {
    
    if (!refund) {
      navigate('/user/bookings')
    }
  }, [refund, navigate])

  if (!refund) {
    return null
  }

  const isRefunded = refund.refundStatus === 'REFUNDED'

  const handleViewBookings = () => {
    navigate('/user/bookings')
  }

  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow">
            <div className="card-body text-center p-5">
              {isRefunded && (
                <>
                  <div className="mb-4">
                    <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '5rem' }}></i>
                  </div>
                  <h3 className="mb-3 text-success">Refund Processed Successfully!</h3>
                  <p className="lead mb-4">
                    Your booking has been cancelled and refund has been processed.
                  </p>
                </>
              )}

              <div className="card mb-4" style={{ backgroundColor: '#f8f9fa' }}>
                <div className="card-body">
                  <div className="row mb-3">
                    <div className="col-4 text-end">
                      <strong>Booking Code:</strong>
                    </div>
                    <div className="col-8 text-start">
                      {refund.bookingCode || 'N/A'}
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-4 text-end">
                      <strong>Refund Amount:</strong>
                    </div>
                    <div className="col-8 text-start">
                      <h5 className="mb-0 text-primary">₹{refund.refundAmount?.toFixed(2) || '0.00'}</h5>
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-4 text-end">
                      <strong>Refund Status:</strong>
                    </div>
                    <div className="col-8 text-start">
                      {isRefunded ? (
                        <span className="badge bg-success">REFUNDED</span>
                      ) : (
                        <span className="badge bg-secondary">{refund.refundStatus}</span>
                      )}
                    </div>
                  </div>
                  {refund.message && (
                    <div className="row">
                      <div className="col-4 text-end">
                        <strong>Message:</strong>
                      </div>
                      <div className="col-8 text-start">
                        {refund.message}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <button
                className="btn btn-primary"
                style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
                onClick={handleViewBookings}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Back to My Bookings
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RefundStatus
