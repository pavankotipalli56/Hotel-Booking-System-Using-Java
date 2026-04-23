import React from 'react'

const SearchForm = ({ formData, onChange, onSubmit, isLoading }) => {
  return (
    <div className="card shadow">
      <div className="card-header" style={{ backgroundColor: '#1a4d7a', color: '#ffffff' }}>
        <h5 className="mb-0">Search Available Rooms</h5>
      </div>
      <div className="card-body p-4">
        <form onSubmit={onSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label htmlFor="checkInDate" className="form-label">
                Check-in Date <span className="text-danger">*</span>
              </label>
              <input
                type="date"
                className="form-control"
                id="checkInDate"
                name="checkInDate"
                value={formData.checkInDate || ''}
                onChange={onChange}
                required
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="col-md-4">
              <label htmlFor="checkOutDate" className="form-label">
                Check-out Date <span className="text-danger">*</span>
              </label>
              <input
                type="date"
                className="form-control"
                id="checkOutDate"
                name="checkOutDate"
                value={formData.checkOutDate || ''}
                onChange={onChange}
                required
                min={formData.checkInDate || new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="col-md-4">
              <label htmlFor="roomType" className="form-label">Room Type</label>
              <select
                className="form-select"
                id="roomType"
                name="roomType"
                value={formData.roomType || 'ALL'}
                onChange={onChange}
              >
                <option value="ALL">All Types</option>
                <option value="SINGLE">Single</option>
                <option value="DOUBLE">Double</option>
                <option value="DELUXE">Deluxe</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <button
              type="submit"
              className="btn btn-primary w-100"
              style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Searching...
                </>
              ) : (
                <>
                  <i className="bi bi-search me-2"></i>
                  Search Rooms
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default SearchForm
