import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const PaymentStatus = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { payment } = location.state || {}

  useEffect(() => {
    
    if (!payment) {
      navigate('/user/bookings')
    }
  }, [payment, navigate])

  if (!payment) {
    return null
  }

  const isSuccess = payment.status === 'SUCCESS'
  const isFailed = payment.status === 'FAILED'

  const handleViewBookings = () => {
    navigate('/user/bookings')
  }

  const handleRetryPayment = () => {
    
    navigate('/user/bookings')
  }

  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow">
            <div className="card-body text-center p-5">
              {isSuccess && (
                <>
                  <div className="mb-4">
                    <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '5rem' }}></i>
                  </div>
                  <h3 className="mb-3 text-success">Payment Successful!</h3>
                  <p className="lead mb-4">
                    Your payment has been processed successfully.
                  </p>
                </>
              )}

              {isFailed && (
                <>
                  <div className="mb-4">
                    <i className="bi bi-x-circle-fill text-danger" style={{ fontSize: '5rem' }}></i>
                  </div>
                  <h3 className="mb-3 text-danger">Payment Failed</h3>
                  <p className="lead mb-4">
                    Your payment could not be processed.
                  </p>
                </>
              )}

              <div className="card mb-4" style={{ backgroundColor: '#f8f9fa' }}>
                <div className="card-body">
                  <div className="row mb-3">
                    <div className="col-4 text-end">
                      <strong>Payment Reference:</strong>
                    </div>
                    <div className="col-8 text-start">
                      {payment.paymentRef || 'N/A'}
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-4 text-end">
                      <strong>Booking Code:</strong>
                    </div>
                    <div className="col-8 text-start">
                      {payment.bookingCode || 'N/A'}
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-4 text-end">
                      <strong>Amount:</strong>
                    </div>
                    <div className="col-8 text-start">
                      ₹{payment.amount?.toFixed(2) || '0.00'}
                    </div>
                  </div>
                  <div className="row mb-3">
                    <div className="col-4 text-end">
                      <strong>Status:</strong>
                    </div>
                    <div className="col-8 text-start">
                      {isSuccess ? (
                        <span className="badge bg-success">SUCCESS</span>
                      ) : (
                        <span className="badge bg-danger">FAILED</span>
                      )}
                    </div>
                  </div>
                  {payment.message && (
                    <div className="row">
                      <div className="col-4 text-end">
                        <strong>Message:</strong>
                      </div>
                      <div className="col-8 text-start">
                        {payment.message}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {isSuccess && (
                <button
                  className="btn btn-primary"
                  style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
                  onClick={handleViewBookings}
                >
                  <i className="bi bi-calendar-check me-2"></i>
                  View My Bookings
                </button>
              )}

              {isFailed && (
                <div>
                  <button
                    className="btn btn-primary me-2"
                    style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
                    onClick={handleRetryPayment}
                  >
                    <i className="bi bi-arrow-clockwise me-2"></i>
                    Retry Payment
                  </button>
                  <button
                    className="btn btn-outline-secondary"
                    onClick={handleViewBookings}
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to Bookings
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentStatus
