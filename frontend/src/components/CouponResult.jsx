import React from 'react'

const CouponResult = ({ result }) => {
  if (!result) {
    return null
  }

  return (
    <div className="card shadow border-success">
      <div className="card-header bg-success text-white">
        <h5 className="mb-0">
          <i className="bi bi-check-circle me-2"></i>
          Coupon Applied Successfully
        </h5>
      </div>
      <div className="card-body">
        <div className="row">
          <div className="col-md-6 mb-3">
            <strong>Coupon Code:</strong>
            <p className="mb-0">
              <span className="badge bg-primary fs-6">{result.code}</span>
            </p>
          </div>
          <div className="col-md-6 mb-3">
            <strong>Discount Amount:</strong>
            <p className="mb-0 fs-5 text-success fw-bold">
              ₹{result.discountAmount?.toFixed(2) || '0.00'}
            </p>
          </div>
        </div>
        <hr />
        <div className="row">
          <div className="col-md-6 mb-3">
            <strong>Final Payable Amount:</strong>
            <p className="mb-0 fs-4 text-primary fw-bold">
              ₹{result.finalAmount?.toFixed(2) || '0.00'}
            </p>
          </div>
          <div className="col-md-6 mb-3">
            {result.message && (
              <div className="alert alert-info mb-0">
                <i className="bi bi-info-circle me-2"></i>
                {result.message}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CouponResult
