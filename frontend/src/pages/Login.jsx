import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import authService from '../services/authService'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    
    try {
      const response = await authService.login(formData.email, formData.password)
      
      const email = (response.email || formData.email).toLowerCase().trim()
      
      const password = formData.password.trim()
      
      localStorage.setItem('userRole', response.role)
      localStorage.setItem('userEmail', email)
      
      localStorage.setItem('userPassword', password)
      if (response.name) {
        localStorage.setItem('userName', response.name)
      }
      
      console.log('Stored credentials:', {
        email: localStorage.getItem('userEmail'),
        role: localStorage.getItem('userRole'),
        password: localStorage.getItem('userPassword') ? '***' : 'MISSING',
        name: localStorage.getItem('userName')
      })
      
      if (response.role === 'ADMIN') {
        navigate('/admin/dashboard')
      } else if (response.role === 'CUSTOMER') {
        navigate('/user/dashboard')
      } else {
        setError('Invalid user role')
      }
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          'Login failed. Please check your credentials.'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card shadow">
              <div className="card-header text-center" style={{ backgroundColor: '#1a4d7a', color: '#ffffff' }}>
                <h3 className="mb-0">
                  <i className="bi bi-building me-2"></i>
                  Hotel Booking System
                </h3>
                <p className="mb-0 mt-2 small">Login</p>
              </div>
              <div className="card-body p-4">
                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      placeholder="Enter your password"
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary w-100 mb-3"
                    style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Logging in...
                      </>
                    ) : (
                      'Login'
                    )}
                  </button>
                  <div className="text-center">
                    <p className="mb-0">
                      Don't have an account? <Link to="/register">Register here</Link>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
