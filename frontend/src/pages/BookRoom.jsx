import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import bookingService from '../services/bookingService'
import BookingForm from '../components/BookingForm'

const BookRoom = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [bookingCode, setBookingCode] = useState('')

  const { room, checkInDate, checkOutDate } = location.state || {}

  useEffect(() => {
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    
    if (!userRole || !userEmail) {
      setError('Please login to book a room')
      setTimeout(() => {
        window.location.href = '/login'
      }, 2000)
      return
    }

    if (!room || !checkInDate || !checkOutDate) {
      setError('Missing booking information. Please search for rooms again.')
      setTimeout(() => {
        navigate('/user/search')
      }, 3000)
    }
  }, [room, checkInDate, checkOutDate, navigate])

  const handleSubmit = async () => {
    if (!room || !room.roomId) {
      setError('Room information is missing')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const response = await bookingService.createBooking(
        room.roomId,
        checkInDate,
        checkOutDate
      )
      
      setSuccess(true)
      setBookingCode(response.bookingCode)
      
      setTimeout(() => {
        navigate('/user/bookings')
      }, 3000)
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          err?.message ||
                          'Failed to create booking'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  if (success) {
    return (
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow">
              <div className="card-body text-center p-5">
                <div className="mb-4">
                  <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '4rem' }}></i>
                </div>
                <h3 className="mb-3" style={{ color: '#1a4d7a' }}>Booking Confirmed!</h3>
                <p className="lead mb-4">
                  Your booking has been successfully created.
                </p>
                <div className="mb-4 p-3" style={{ backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                  <p className="mb-1"><strong>Booking Code:</strong></p>
                  <h4 className="text-primary">{bookingCode}</h4>
                </div>
                <p className="text-muted">
                  Redirecting to My Bookings...
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!room || !checkInDate || !checkOutDate) {
    return (
      <div className="container-fluid">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow">
              <div className="card-body text-center p-5">
                <div className="alert alert-warning">
                  {error || 'Missing booking information. Please search for rooms again.'}
                </div>
                <button
                  className="btn btn-primary"
                  style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
                  onClick={() => navigate('/user/search')}
                >
                  <i className="bi bi-arrow-left me-2"></i>
                  Back to Search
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
        <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>Book Room</h2>
        <p className="text-muted">Review your booking details and confirm</p>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          <BookingForm
            room={room}
            checkInDate={checkInDate}
            checkOutDate={checkOutDate}
            onSubmit={handleSubmit}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </div>
    </div>
  )
}

export default BookRoom
