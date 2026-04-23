import React, { useState, useEffect } from 'react'

const UserDashboard = () => {
  const [userName, setUserName] = useState('')

  useEffect(() => {
    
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
  }, [])

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <div className="card shadow">
            <div className="card-body p-5 text-center">
              <h2 className="mb-3" style={{ color: '#1a4d7a' }}>
                Welcome, {userName || 'User'}!
              </h2>
              <p className="lead text-muted">
                You are logged in as a Customer
              </p>
              <div className="mt-4">
                <p className="text-secondary">
                  <i className="bi bi-envelope me-2"></i>
                  {localStorage.getItem('userEmail')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserDashboard
