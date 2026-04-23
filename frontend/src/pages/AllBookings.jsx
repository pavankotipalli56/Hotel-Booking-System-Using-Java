import React, { useState, useEffect } from 'react'
import bookingService from '../services/bookingService'
import BookingTable from '../components/BookingTable'

const AllBookings = () => {
  const [bookings, setBookings] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    
    if (!userRole || !userEmail) {
      setError('Please login to view bookings')
      setIsLoading(false)
      setTimeout(() => {
        window.location.href = '/login'
      }, 2000)
      return
    }

    if (userRole !== 'ADMIN') {
      setError('Access denied. Admin privileges required.')
      setIsLoading(false)
      return
    }

    loadBookings()
  }, [])

  const loadBookings = async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await bookingService.getAllBookings()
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

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>All Bookings</h2>
        <p className="text-muted mb-0">View all customer bookings</p>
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
          showCustomerName={true}
          isAdmin={true}
        />
      )}
    </div>
  )
}

export default AllBookings
