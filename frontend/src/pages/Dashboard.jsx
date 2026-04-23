import React from 'react'
import { StatCard } from '../components/Cards'

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Bookings',
      value: '124',
      icon: 'bi-calendar-check',
      color: 'primary',
      trend: 'up',
      trendValue: '+12%'
    },
    {
      title: 'Available Rooms',
      value: '45',
      icon: 'bi-door-open',
      color: 'success',
      trend: 'up',
      trendValue: '+5'
    },
    {
      title: 'Revenue',
      value: '₹12,450',
      icon: 'bi-currency-exchange',
      color: 'secondary',
      trend: 'up',
      trendValue: '+8%'
    },
    {
      title: 'Pending Payments',
      value: '8',
      icon: 'bi-clock-history',
      color: 'warning',
      trend: 'down',
      trendValue: '-3'
    }
  ]

  return (
    <div className="dashboard">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary-custom">Dashboard</h2>
        <div>
          <button className="btn btn-primary">
            <i className="bi bi-plus-circle me-2"></i>
            New Booking
          </button>
        </div>
      </div>

      <div className="row">
        {stats.map((stat, index) => (
          <div key={index} className="col-md-3 col-sm-6">
            <StatCard {...stat} />
          </div>
        ))}
      </div>

      <div className="row mt-4">
        <div className="col-md-8">
          <div className="card fade-in">
            <div className="card-header">
              <h5 className="mb-0">Recent Bookings</h5>
            </div>
            <div className="card-body">
              <p className="text-secondary">Recent bookings will be displayed here</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card fade-in">
            <div className="card-header">
              <h5 className="mb-0">Quick Actions</h5>
            </div>
            <div className="card-body">
              <button className="btn btn-primary w-100 mb-2">
                <i className="bi bi-plus-circle me-2"></i>
                Add Room
              </button>
              <button className="btn btn-secondary w-100 mb-2">
                <i className="bi bi-calendar-plus me-2"></i>
                New Booking
              </button>
              <button className="btn btn-outline-primary w-100">
                <i className="bi bi-file-earmark-text me-2"></i>
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
