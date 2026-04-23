import React from 'react'

const CouponTable = ({ coupons, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  const isExpired = (expiryDate) => {
    if (!expiryDate) return false
    const expiry = new Date(expiryDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    return expiry < today
  }

  if (!coupons || coupons.length === 0) {
    return (
      <div className="card shadow">
        <div className="card-body text-center py-5">
          <i className="bi bi-inbox" style={{ fontSize: '4rem', color: '#6c757d' }}></i>
          <h5 className="mt-3 text-muted">No Coupons Found</h5>
          <p className="text-muted">Create your first coupon to get started.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="card shadow">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">
          <i className="bi bi-list-ul me-2"></i>
          All Coupons
        </h5>
      </div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead style={{ backgroundColor: '#f8f9fa' }}>
              <tr>
                <th>Code</th>
                <th>Type</th>
                <th>Discount Value</th>
                <th>Status</th>
                <th>Expiry Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((coupon) => (
                <tr key={coupon.id}>
                  <td>
                    <strong className="text-primary">{coupon.code}</strong>
                  </td>
                  <td>
                    <span className={`badge ${coupon.discountType === 'FLAT' ? 'bg-info' : 'bg-warning'}`}>
                      {coupon.discountType}
                    </span>
                  </td>
                  <td>
                    {coupon.discountType === 'FLAT' ? (
                      <span>₹{coupon.discountValue?.toFixed(2) || '0.00'}</span>
                    ) : (
                      <span>{coupon.discountValue?.toFixed(0) || '0'}%</span>
                    )}
                  </td>
                  <td>
                    {coupon.active ? (
                      <span className="badge bg-success">Active</span>
                    ) : (
                      <span className="badge bg-secondary">Inactive</span>
                    )}
                    {isExpired(coupon.expiryDate) && (
                      <span className="badge bg-danger ms-1">Expired</span>
                    )}
                  </td>
                  <td>
                    {formatDate(coupon.expiryDate)}
                    {isExpired(coupon.expiryDate) && (
                      <i className="bi bi-exclamation-triangle text-danger ms-1" title="Expired"></i>
                    )}
                  </td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      {onEdit && (
                        <button
                          className="btn btn-outline-primary"
                          onClick={() => onEdit(coupon)}
                          title="Edit Coupon"
                        >
                          <i className="bi bi-pencil"></i>
                        </button>
                      )}
                      {onDelete && (
                        <button
                          className="btn btn-outline-danger"
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete coupon "${coupon.code}"?`)) {
                              onDelete(coupon.id)
                            }
                          }}
                          title="Delete Coupon"
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default CouponTable
