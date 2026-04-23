import React from 'react'

const PaymentForm = ({ bookingCode, totalAmount, formData, onChange, onSubmit, isLoading, error }) => {
  return (
    <div className="card shadow">
      <div className="card-header" style={{ backgroundColor: '#1a4d7a', color: '#ffffff' }}>
        <h5 className="mb-0">Payment Details</h5>
      </div>
      <div className="card-body p-4">
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <div className="mb-4">
          <h6 className="text-muted mb-3">Booking Information</h6>
          <div className="row mb-2">
            <div className="col-4">
              <strong>Booking Code:</strong>
            </div>
            <div className="col-8">
              {bookingCode || 'N/A'}
            </div>
          </div>
          <div className="row mb-2">
            <div className="col-4">
              <strong>Total Amount:</strong>
            </div>
            <div className="col-8">
              <h5 className="mb-0 text-primary">₹{totalAmount?.toFixed(2) || '0.00'}</h5>
            </div>
          </div>
        </div>

        <hr />

        <div className="mb-4">
          <h6 className="text-muted mb-3">Payment Method</h6>
          <label htmlFor="paymentMethod" className="form-label">
            Select Payment Method <span className="text-danger">*</span>
          </label>
          <select
            className="form-select"
            id="paymentMethod"
            name="paymentMethod"
            value={formData.paymentMethod || ''}
            onChange={onChange}
            required
          >
            <option value="">-- Select Payment Method --</option>
            <option value="CARD">Card</option>
            <option value="UPI">UPI</option>
            <option value="NETBANKING">Net Banking</option>
          </select>
        </div>

        <div className="alert alert-info" role="alert">
          <i className="bi bi-info-circle me-2"></i>
          <strong>Test Mode:</strong> This is a test payment gateway. Payment will be processed in test mode only.
        </div>

        <button
          type="button"
          className="btn btn-primary w-100"
          style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
          onClick={onSubmit}
          disabled={isLoading || !formData.paymentMethod || !bookingCode || !totalAmount}
        >
          {isLoading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2"></span>
              Processing Payment...
            </>
          ) : (
            <>
              <i className="bi bi-credit-card me-2"></i>
              Pay Now
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default PaymentForm
