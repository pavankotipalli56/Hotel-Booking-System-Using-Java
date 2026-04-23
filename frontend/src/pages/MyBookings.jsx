import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import bookingService from '../services/bookingService'
import BookingTable from '../components/BookingTable'

const MyBookings = () => {
  const [bookings, setBookings] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    const userPassword = localStorage.getItem('userPassword')
    
    if (!userRole || !userEmail || !userPassword) {
      setError('Please login to view your bookings')
      setIsLoading(false)
      navigate('/login')
      return
    }

    loadBookings()
  }, [navigate])

  const loadBookings = async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await bookingService.getMyBookings()
      setBookings(data)
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          err?.message ||
                          'Failed to load bookings'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = async (bookingCode) => {
    if (!window.confirm(`Are you sure you want to cancel booking ${bookingCode}?`)) {
      return
    }

    try {
      await bookingService.cancelBooking(bookingCode)
      
      loadBookings()
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          err?.message ||
                          'Failed to cancel booking'
      alert(errorMessage)
    }
  }

  const handlePay = (booking) => {
    navigate('/user/payment', {
      state: {
        bookingCode: booking.bookingCode,
        totalAmount: booking.totalAmount
      }
    })
  }

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>My Bookings</h2>
            <p className="text-muted mb-0">View and manage your bookings</p>
          </div>
          <button
            className="btn btn-outline-primary"
            onClick={() => navigate('/user/search')}
          >
            <i className="bi bi-plus-circle me-2"></i>
            New Booking
          </button>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {isLoading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <BookingTable
          bookings={bookings}
          onCancel={handleCancel}
          onPay={handlePay}
        />
      )}
    </div>
  )
}

export default MyBookings
