import React, { useState, useEffect } from 'react'
import dashboardService from '../services/dashboardService'
import StatCard from '../components/StatCard'
import RecentBookingsTable from '../components/RecentBookingsTable'

const AdminDashboard = () => {
  const [stats, setStats] = useState(null)
  const [recentBookings, setRecentBookings] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    
    if (!userRole || !userEmail) {
      setError('Please login to access dashboard')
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

    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    setIsLoading(true)
    setError('')

    try {
      
      const [statsData, bookingsData] = await Promise.all([
        dashboardService.getDashboardStats(),
        dashboardService.getRecentBookings()
      ])
      
      setStats(statsData)
      setRecentBookings(bookingsData)
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          err?.message ||
                          'Failed to load dashboard data'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>Admin Dashboard</h2>
        <p className="text-muted mb-0">Overview of hotel operations and statistics</p>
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
      ) : stats ? (
        <>
          
          <div className="row mb-4">
            <div className="col-md-4 col-sm-6 mb-3">
              <StatCard
                title="Total Rooms"
                value={stats.totalRooms || 0}
                icon="bi-door-open"
                color="primary"
              />
            </div>
            <div className="col-md-4 col-sm-6 mb-3">
              <StatCard
                title="Available Rooms"
                value={stats.availableRooms || 0}
                icon="bi-check-circle"
                color="success"
              />
            </div>
            <div className="col-md-4 col-sm-6 mb-3">
              <StatCard
                title="Booked Rooms"
                value={stats.bookedRooms || 0}
                icon="bi-calendar-check"
                color="info"
              />
            </div>
            <div className="col-md-4 col-sm-6 mb-3">
              <StatCard
                title="Total Bookings"
                value={stats.totalBookings || 0}
                icon="bi-receipt"
                color="secondary"
              />
            </div>
            <div className="col-md-4 col-sm-6 mb-3">
              <StatCard
                title="Cancelled Bookings"
                value={stats.cancelledBookings || 0}
                icon="bi-x-circle"
                color="danger"
              />
            </div>
            <div className="col-md-4 col-sm-6 mb-3">
              <StatCard
                title="Total Revenue"
                value={`₹${(stats.totalRevenue || 0).toFixed(2)}`}
                icon="bi-currency-exchange"
                color="warning"
              />
            </div>
          </div>

          <div className="row">
            <div className="col-12">
              <RecentBookingsTable bookings={recentBookings} />
            </div>
          </div>
        </>
      ) : null}
    </div>
  )
}

export default AdminDashboard
