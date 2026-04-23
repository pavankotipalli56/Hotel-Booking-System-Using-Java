import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = ({ isOpen }) => {
  const location = useLocation()

  const menuItems = [
    {
      path: '/admin/dashboard',
      icon: 'bi-speedometer2',
      label: 'Dashboard'
    },
    {
      path: '/admin/rooms',
      icon: 'bi-door-open',
      label: 'Rooms'
    },
    {
      path: '/admin/bookings',
      icon: 'bi-calendar-check',
      label: 'Bookings'
    },
    {
      path: '/admin/payments',
      icon: 'bi-credit-card',
      label: 'Payments'
    },
    {
      path: '/admin/coupons',
      icon: 'bi-ticket-perforated',
      label: 'Coupons'
    }
  ]

  const isActive = (path) => {
    return location.pathname === path
  }

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'closed'} slide-in-left`}>
      <div className="sidebar-header p-3 bg-primary-dark">
        <h5 className="text-light mb-0">
          <i className="bi bi-grid-3x3-gap me-2"></i>
          Admin Panel
        </h5>
      </div>
      
      <nav className="sidebar-nav">
        <ul className="list-unstyled mb-0">
          {menuItems.map((item, index) => (
            <li key={index} className="stagger-item">
              <Link
                to={item.path}
                className={`sidebar-item ${isActive(item.path) ? 'active' : ''}`}
                style={{ textDecoration: 'none' }}
              >
                <i className={`bi ${item.icon} me-3`}></i>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
