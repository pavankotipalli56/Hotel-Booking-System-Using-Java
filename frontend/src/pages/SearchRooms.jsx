import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import availabilityService from '../services/availabilityService'
import SearchForm from '../components/SearchForm'

const SearchRooms = () => {
  const [formData, setFormData] = useState({
    checkInDate: '',
    checkOutDate: '',
    roomType: 'ALL'
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    const userPassword = localStorage.getItem('userPassword')
    
    if (!userRole || !userEmail || !userPassword) {
      navigate('/login')
      return
    }
  }, [navigate])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
    setError('')
    
    if (name === 'checkInDate' && formData.checkOutDate) {
      if (formData.checkOutDate < value) {
        setFormData(prev => ({ ...prev, checkOutDate: '' }))
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    
    if (!userRole || !userEmail) {
      setError('Please login to search for rooms')
      setIsLoading(false)
      navigate('/login')
      return
    }

    const userPassword = localStorage.getItem('userPassword')
    if (!userPassword) {
      setError('Session expired. Please login again.')
      setIsLoading(false)
      navigate('/login')
      return
    }

    try {
      const roomType = formData.roomType === 'ALL' ? null : formData.roomType
      const results = await availabilityService.searchAvailableRooms(
        formData.checkInDate,
        formData.checkOutDate,
        roomType
      )
      
      navigate('/user/search/results', {
        state: {
          rooms: results,
          searchParams: {
            checkInDate: formData.checkInDate,
            checkOutDate: formData.checkOutDate,
            roomType: formData.roomType
          }
        }
      })
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          err?.message ||
                          'Failed to search rooms'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container-fluid">
      <div className="hero-section" style={{ backgroundColor: '#1a4d7a', color: '#ffffff', padding: '3rem 0', marginBottom: '2rem' }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center">
              <h1 className="display-5 fw-bold mb-3">Find Your Perfect Room</h1>
              <p className="lead">Search for available rooms and book your stay</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <SearchForm
              formData={formData}
              onChange={handleChange}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchRooms
