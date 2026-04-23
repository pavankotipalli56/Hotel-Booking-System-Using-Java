import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import CouponResult from '../components/CouponResult'
import couponService from '../services/couponService'

const ApplyCoupon = () => {
  const navigate = useNavigate()
  const location = useLocation()
  
  const bookingAmount = location.state?.bookingAmount || location.state?.totalAmount || 0
  
  const [formData, setFormData] = useState({
    code: '',
    bookingAmount: bookingAmount
  })
  const [result, setResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    const userPassword = localStorage.getItem('userPassword')
    
    if (!userRole || !userEmail || !userPassword) {
      navigate('/login')
      return
    }

    if (userRole !== 'CUSTOMER') {
      navigate('/user/dashboard')
      return
    }

    if (!bookingAmount || bookingAmount <= 0) {
      setError('Invalid booking amount. Please go back and try again.')
    }
  }, [navigate, bookingAmount])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    setError('')
    setResult(null)
  }

  const handleApply = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setResult(null)

    if (!formData.code || formData.code.trim() === '') {
      setError('Please enter a coupon code')
      setIsLoading(false)
      return
    }

    try {
      const response = await couponService.applyCoupon(
        formData.code.trim().toUpperCase(),
        formData.bookingAmount
      )
      setResult(response)
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.message || 
                          err?.error ||
                          'Failed to apply coupon'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleContinue = () => {
    
    if (location.state?.returnPath) {
      navigate(location.state.returnPath, {
        state: {
          ...location.state,
          couponResult: result
        }
      })
    } else {
      navigate('/user/payment', {
        state: {
          ...location.state,
          couponResult: result
        }
      })
    }
  }

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>Apply Coupon</h2>
        <p className="text-muted mb-0">Enter your coupon code to get a discount</p>
      </div>

      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          <i className="bi bi-exclamation-circle me-2"></i>
          {error}
          <button
            type="button"
            className="btn-close"
            onClick={() => setError('')}
            aria-label="Close"
          ></button>
        </div>
      )}

      <div className="row justify-content-center">
        <div className="col-lg-8">
          {!result ? (
            <div className="card shadow">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">
                  <i className="bi bi-ticket-perforated me-2"></i>
                  Enter Coupon Code
                </h5>
              </div>
              <div className="card-body">
                <form onSubmit={handleApply}>
                  <div className="mb-3">
                    <label htmlFor="bookingAmount" className="form-label">
                      Booking Amount
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="bookingAmount"
                      name="bookingAmount"
                      value={`₹${formData.bookingAmount?.toFixed(2) || '0.00'}`}
                      readOnly
                      style={{ backgroundColor: '#f8f9fa' }}
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="code" className="form-label">
                      Coupon Code <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control form-control-lg"
                      id="code"
                      name="code"
                      value={formData.code}
                      onChange={handleChange}
                      placeholder="Enter coupon code (e.g., SAVE20)"
                      required
                      style={{ textTransform: 'uppercase' }}
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={isLoading || !formData.bookingAmount || formData.bookingAmount <= 0}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Applying...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle me-2"></i>
                        Apply Coupon
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <>
              <CouponResult result={result} />
              <div className="mt-3 text-center">
                <button
                  className="btn btn-primary me-2"
                  onClick={handleContinue}
                >
                  <i className="bi bi-arrow-right me-2"></i>
                  Continue to Payment
                </button>
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => {
                    setResult(null)
                    setFormData({ ...formData, code: '' })
                  }}
                >
                  <i className="bi bi-arrow-left me-2"></i>
                  Try Another Code
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default ApplyCoupon
