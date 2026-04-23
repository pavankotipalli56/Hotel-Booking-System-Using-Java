import React, { useState } from 'react'

const UpdateProfileForm = ({ profile, onUpdate }) => {
  const [name, setName] = useState(profile?.name || '')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  React.useEffect(() => {
    if (profile?.name) {
      setName(profile.name)
    }
  }, [profile])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!name.trim()) {
      setError('Name cannot be empty')
      return
    }

    setIsLoading(true)
    try {
      const updatedProfile = await onUpdate(name.trim())
      setSuccess('Profile updated successfully!')
      setName(updatedProfile.name)
      
      localStorage.setItem('userName', updatedProfile.name)
      
      window.dispatchEvent(new Event('profileUpdated'))
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.message || 
                          err?.error ||
                          'Failed to update profile'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="card shadow">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          <i className="bi bi-pencil-square me-2"></i>
          Update Profile
        </h5>
      </div>
      <div className="card-body">
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        {success && (
          <div className="alert alert-success" role="alert">
            {success}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading}
            style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
          >
            {isLoading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Saving...
              </>
            ) : (
              <>
                <i className="bi bi-save me-2"></i>
                Save Changes
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}

export default UpdateProfileForm
