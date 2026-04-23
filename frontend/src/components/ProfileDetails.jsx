import React from 'react'

const ProfileDetails = ({ profile }) => {
  if (!profile) {
    return null
  }

  return (
    <div className="card shadow">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          <i className="bi bi-person-circle me-2"></i>
          Profile Details
        </h5>
      </div>
      <div className="card-body">
        <div className="row mb-3">
          <div className="col-md-3">
            <strong>Name:</strong>
          </div>
          <div className="col-md-9">
            {profile.name || 'N/A'}
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-3">
            <strong>Email:</strong>
          </div>
          <div className="col-md-9">
            {profile.email || 'N/A'}
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-3">
            <strong>Role:</strong>
          </div>
          <div className="col-md-9">
            <span className="badge bg-info">{profile.role || 'N/A'}</span>
          </div>
        </div>
        <div className="row">
          <div className="col-md-3">
            <strong>Status:</strong>
          </div>
          <div className="col-md-9">
            {profile.active ? (
              <span className="badge bg-success">Active</span>
            ) : (
              <span className="badge bg-danger">Inactive</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileDetails
