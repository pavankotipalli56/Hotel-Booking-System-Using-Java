import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({ onToggleSidebar, isUserLayout = false }) => {
  const navigate = useNavigate()
  const [userName, setUserName] = useState('')

  useEffect(() => {
    const updateUserName = () => {
      const storedName = localStorage.getItem('userName')
      if (storedName) {
        setUserName(storedName)
      } else {
        const email = localStorage.getItem('userEmail')
        if (email) {
          const name = email.split('@')[0]
          setUserName(name.charAt(0).toUpperCase() + name.slice(1))
        }
      }
    }
    
    updateUserName()
    
    const handleProfileUpdate = () => {
      updateUserName()
    }
    
    window.addEventListener('profileUpdated', handleProfileUpdate)
    
    return () => {
      window.removeEventListener('profileUpdated', handleProfileUpdate)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('userRole')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userPassword')
    localStorage.removeItem('userName')
    navigate('/login')
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary-custom shadow-custom">
      <div className="container-fluid">
        {!isUserLayout && onToggleSidebar && (
          <button
            className="btn btn-link text-light me-3"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
          >
            <i className="bi bi-list fs-4"></i>
          </button>
        )}
        
        <Link className="navbar-brand fw-bold" to={isUserLayout ? "/user/dashboard" : "/admin/dashboard"}>
          <i className="bi bi-building me-2"></i>
          Hotel Booking System
        </Link>
        
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {isUserLayout ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/user/search">Search Rooms</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/user/bookings">My Bookings</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/user/profile">Profile</Link>
                </li>
                {userName && (
                  <li className="nav-item">
                    <span className="nav-link text-light">
                      <i className="bi bi-person-circle me-1"></i>
                      {userName}
                    </span>
                  </li>
                )}
                <li className="nav-item">
                  <button className="btn btn-secondary ms-2" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item dropdown">
                  <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                    <i className="bi bi-person-circle me-1"></i>
                    Admin
                  </a>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li><a className="dropdown-item" href="#">Profile</a></li>
                    <li><a className="dropdown-item" href="#">Settings</a></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item" onClick={handleLogout}>
                        Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
