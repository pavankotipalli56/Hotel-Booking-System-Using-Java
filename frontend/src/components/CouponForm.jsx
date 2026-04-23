import React, { useState, useEffect } from 'react'

const CouponForm = ({ onSubmit, isLoading = false, initialData = null, isEdit = false }) => {
  const [formData, setFormData] = useState({
    code: '',
    discountType: 'FLAT',
    discountValue: '',
    expiryDate: '',
    active: true
  })
  const [error, setError] = useState('')

  useEffect(() => {
    if (initialData) {
      setFormData({
        code: initialData.code || '',
        discountType: initialData.discountType || 'FLAT',
        discountValue: initialData.discountValue || '',
        expiryDate: initialData.expiryDate ? initialData.expiryDate.split('T')[0] : '',
        active: initialData.active !== undefined ? initialData.active : true
      })
    }
  }, [initialData])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!formData.code || formData.code.trim() === '') {
      setError('Coupon code is required')
      return
    }

    if (!formData.discountValue || parseFloat(formData.discountValue) <= 0) {
      setError('Discount value must be greater than 0')
      return
    }

    if (!formData.expiryDate) {
      setError('Expiry date is required')
      return
    }

    const expiryDate = new Date(formData.expiryDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (expiryDate < today) {
      setError('Expiry date must be in the future')
      return
    }

    if (formData.discountType === 'PERCENTAGE' && parseFloat(formData.discountValue) > 100) {
      setError('Percentage discount cannot exceed 100%')
      return
    }

    onSubmit({
      code: formData.code.trim().toUpperCase(),
      discountType: formData.discountType,
      discountValue: parseFloat(formData.discountValue),
      expiryDate: formData.expiryDate
    })
  }

  return (
    <div className="card shadow">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          <i className="bi bi-ticket-perforated me-2"></i>
          {isEdit ? 'Edit Coupon' : 'Create New Coupon'}
        </h5>
      </div>
      <div className="card-body">
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="code" className="form-label">
              Coupon Code <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              id="code"
              name="code"
              value={formData.code}
              onChange={handleChange}
              placeholder="Enter coupon code (e.g., SAVE20)"
              required
              disabled={isEdit}
            />
            {isEdit && (
              <small className="form-text text-muted">
                Coupon code cannot be changed
              </small>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="discountType" className="form-label">
              Discount Type <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              id="discountType"
              name="discountType"
              value={formData.discountType}
              onChange={handleChange}
              required
            >
              <option value="FLAT">Flat Amount (₹)</option>
              <option value="PERCENTAGE">Percentage (%)</option>
            </select>
          </div>

          <div className="mb-3">
            <label htmlFor="discountValue" className="form-label">
              Discount Value <span className="text-danger">*</span>
            </label>
            <input
              type="number"
              className="form-control"
              id="discountValue"
              name="discountValue"
              value={formData.discountValue}
              onChange={handleChange}
              placeholder={formData.discountType === 'FLAT' ? 'Enter amount (e.g., 500)' : 'Enter percentage (e.g., 20)'}
              min="0"
              step={formData.discountType === 'PERCENTAGE' ? '0.01' : '1'}
              max={formData.discountType === 'PERCENTAGE' ? '100' : ''}
              required
            />
            {formData.discountType === 'PERCENTAGE' && (
              <small className="form-text text-muted">
                Maximum 100%
              </small>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="expiryDate" className="form-label">
              Expiry Date <span className="text-danger">*</span>
            </label>
            <input
              type="date"
              className="form-control"
              id="expiryDate"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              required
            />
          </div>

          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="active"
              name="active"
              checked={formData.active}
              onChange={handleChange}
            />
            <label className="form-check-label" htmlFor="active">
              Active (Coupon is available for use)
            </label>
          </div>

          <div className="d-grid gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  {isEdit ? 'Updating...' : 'Creating...'}
                </>
              ) : (
                <>
                  <i className={`bi ${isEdit ? 'bi-check-circle' : 'bi-plus-circle'} me-2`}></i>
                  {isEdit ? 'Update Coupon' : 'Create Coupon'}
                </>
              )}
            </button>
            {isEdit && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => {
                  setFormData({
                    code: '',
                    discountType: 'FLAT',
                    discountValue: '',
                    expiryDate: '',
                    active: true
                  })
                  if (onSubmit) {
                    onSubmit(null) 
                  }
                }}
              >
                <i className="bi bi-x-circle me-2"></i>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

export default CouponForm
