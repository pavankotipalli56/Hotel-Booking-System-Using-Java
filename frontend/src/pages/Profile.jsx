import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import profileService from '../services/profileService'
import ProfileDetails from '../components/ProfileDetails'
import UpdateProfileForm from '../components/UpdateProfileForm'
import ChangePasswordForm from '../components/ChangePasswordForm'

const Profile = () => {
  const [profile, setProfile] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    const userPassword = localStorage.getItem('userPassword')
    
    if (!userRole || !userEmail || !userPassword) {
      setError('Please login to view your profile')
      setIsLoading(false)
      navigate('/login')
      return
    }

    if (userRole !== 'CUSTOMER') {
      setError('Access denied. Customer privileges required.')
      setIsLoading(false)
      navigate('/user/dashboard')
      return
    }

    loadProfile()
  }, [navigate])

  const loadProfile = async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await profileService.getProfile()
      setProfile(data)
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          err?.message ||
                          'Failed to load profile'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateProfile = async (name) => {
    const updatedProfile = await profileService.updateProfile(name)
    setProfile(updatedProfile)
    
    localStorage.setItem('userName', updatedProfile.name)
    return updatedProfile
  }

  const handleChangePassword = async (oldPassword, newPassword) => {
    await profileService.changePassword(oldPassword, newPassword)
    
    localStorage.setItem('userPassword', newPassword)
  }

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>My Profile</h2>
        <p className="text-muted mb-0">Manage your profile information and password</p>
      </div>

      {error && !isLoading && (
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
        <div className="row">
          <div className="col-lg-8">
            
            <div className="mb-4">
              <ProfileDetails profile={profile} />
            </div>

            <div className="mb-4">
              <UpdateProfileForm 
                profile={profile} 
                onUpdate={handleUpdateProfile}
              />
            </div>

            <div className="mb-4">
              <ChangePasswordForm 
                onChangePassword={handleChangePassword}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Profile
