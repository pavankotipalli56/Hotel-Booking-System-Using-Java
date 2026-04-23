import React, { useState, useEffect } from 'react'
import { BookingTable, DataTable } from '../components/Tables'
import { BookingCard } from '../components/Cards'

const Bookings = () => {
  const isAdmin = window.location.pathname.includes('/admin')
  const [bookings] = useState([
    {
      id: 1,
      roomName: 'Deluxe Suite',
      guestName: 'John Doe',
      checkIn: '2024-01-15',
      checkOut: '2024-01-18',
      status: 'confirmed',
      total: 450
    },
    {
      id: 2,
      roomName: 'Standard Room',
      guestName: 'Jane Smith',
      checkIn: '2024-01-20',
      checkOut: '2024-01-22',
      status: 'pending',
      total: 160
    },
    {
      id: 3,
      roomName: 'Executive Room',
      guestName: 'Bob Johnson',
      checkIn: '2024-01-25',
      checkOut: '2024-01-27',
      status: 'cancelled',
      total: 240
    }
  ])

  useEffect(() => {
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    
    if (!userRole || !userEmail) {
      setTimeout(() => {
        window.location.href = '/login'
      }, 1000)
      return
    }
  }, [])

  const handleView = (booking) => {
    console.log('View booking:', booking)
  }

  const handleEdit = (booking) => {
    console.log('Edit booking:', booking)
  }

  const handleCancel = (booking) => {
    console.log('Cancel booking:', booking)
  }

  return (
    <div className="bookings-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary-custom">
          {isAdmin ? 'All Bookings' : 'My Bookings'}
        </h2>
        {isAdmin && (
          <button className="btn btn-primary">
            <i className="bi bi-plus-circle me-2"></i>
            New Booking
          </button>
        )}
      </div>

      {isAdmin ? (
        <BookingTable
          bookings={bookings}
          onView={handleView}
          onEdit={handleEdit}
          onCancel={handleCancel}
        />
      ) : (
        <div className="row">
          {bookings.map((booking) => (
            <div key={booking.id} className="col-md-6">
              <BookingCard
                booking={booking}
                onView={handleView}
                onCancel={handleCancel}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Bookings
