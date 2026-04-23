import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import paymentService from '../services/paymentService'
import PaymentForm from '../components/PaymentForm'

const Payment = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    paymentMethod: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const { bookingCode, totalAmount } = location.state || {}

  useEffect(() => {
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    
    if (!userRole || !userEmail) {
      setError('Please login to make payment')
      setTimeout(() => {
        window.location.href = '/login'
      }, 2000)
      return
    }

    if (!bookingCode || !totalAmount) {
      setError('Missing booking information. Please try again from My Bookings.')
      setTimeout(() => {
        navigate('/user/bookings')
      }, 3000)
    }
  }, [bookingCode, totalAmount, navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    setError('')
  }

  const handleSubmit = async () => {
    if (!formData.paymentMethod) {
      setError('Please select a payment method')
      return
    }

    if (!bookingCode || !totalAmount) {
      setError('Missing booking information')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const response = await paymentService.initiatePayment(
        bookingCode,
        totalAmount,
        formData.paymentMethod
      )
      
      navigate('/user/payment/status', {
        state: {
          payment: response
        }
      })
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          err?.message ||
                          'Failed to process payment'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  if (!bookingCode || !totalAmount) {
    return (
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow">
              <div className="card-body text-center p-5">
                <div className="alert alert-warning">
                  {error || 'Missing booking information. Please try again from My Bookings.'}
                </div>
                <button
                  className="btn btn-primary"
                  style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
                  onClick={() => navigate('/user/bookings')}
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

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>Payment</h2>
        <p className="text-muted">Complete your booking payment</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <PaymentForm
            bookingCode={bookingCode}
            totalAmount={totalAmount}
            formData={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>
    </div>
  )
}

export default Payment
