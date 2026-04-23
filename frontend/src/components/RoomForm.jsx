import React from 'react'

const RoomForm = ({ formData, onChange, onSubmit, onCancel, isLoading, submitLabel = 'Submit' }) => {
  return (
    <div className="card shadow">
      <div className="card-header" style={{ backgroundColor: '#1a4d7a', color: '#ffffff' }}>
        <h5 className="mb-0">Room Information</h5>
      </div>
      <div className="card-body p-4">
        <form onSubmit={onSubmit}>
          <div className="mb-3">
            <label htmlFor="roomNumber" className="form-label">Room Number <span className="text-danger">*</span></label>
            <input
              type="text"
              className="form-control"
              id="roomNumber"
              name="roomNumber"
              value={formData.roomNumber || ''}
              onChange={onChange}
              required
              placeholder="e.g., 101"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="roomType" className="form-label">Room Type <span className="text-danger">*</span></label>
            <select
              className="form-select"
              id="roomType"
              name="roomType"
              value={formData.roomType || ''}
              onChange={onChange}
              required
            >
              <option value="">Select Room Type</option>
              <option value="SINGLE">Single</option>
              <option value="DOUBLE">Double</option>
              <option value="DELUXE">Deluxe</option>
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="pricePerNight" className="form-label">Price Per Night <span className="text-danger">*</span></label>
            <input
              type="number"
              className="form-control"
              id="pricePerNight"
              name="pricePerNight"
              value={formData.pricePerNight || ''}
              onChange={onChange}
              required
              min="0"
              step="0.01"
              placeholder="0.00"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea
              className="form-control"
              id="description"
              name="description"
              value={formData.description || ''}
              onChange={onChange}
              rows="3"
              placeholder="Room description..."
            ></textarea>
          </div>

          <div className="d-flex justify-content-end gap-2">
            {onCancel && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onCancel}
                disabled={isLoading}
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="btn btn-primary"
              style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Processing...
                </>
              ) : (
                submitLabel
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RoomForm
