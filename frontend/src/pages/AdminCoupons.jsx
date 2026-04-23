import React, { useState, useEffect } from 'react'
import CouponForm from '../components/CouponForm'
import CouponTable from '../components/CouponTable'
import couponService from '../services/couponService'

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingList, setIsLoadingList] = useState(true)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [editingCoupon, setEditingCoupon] = useState(null)

  useEffect(() => {
    loadCoupons()
  }, [])

  const loadCoupons = async () => {
    setIsLoadingList(true)
    setError('')
    try {
      const data = await couponService.getAllCoupons()
      setCoupons(data)
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.message || 
                          err?.error ||
                          'Failed to load coupons'
      setError(errorMessage)
    } finally {
      setIsLoadingList(false)
    }
  }

  const handleCreateCoupon = async (couponData) => {
    if (!couponData) {
      
      setEditingCoupon(null)
      return
    }

    setIsLoading(true)
    setError('')
    setSuccess('')

    try {
      if (editingCoupon) {
        
        await couponService.updateCoupon(
          editingCoupon.id,
          couponData.code,
          couponData.discountType,
          couponData.discountValue,
          couponData.expiryDate
        )
        setSuccess(`Coupon "${couponData.code}" updated successfully!`)
        setEditingCoupon(null)
      } else {
        
        await couponService.createCoupon(
          couponData.code,
          couponData.discountType,
          couponData.discountValue,
          couponData.expiryDate
        )
        setSuccess(`Coupon "${couponData.code}" created successfully!`)
      }
      
      await loadCoupons()
      
      setTimeout(() => {
        setSuccess('')
      }, 5000)
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.message || 
                          err?.error ||
                          'Failed to save coupon'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEdit = (coupon) => {
    setEditingCoupon(coupon)
    setError('')
    setSuccess('')
    
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = async (id) => {
    setIsLoading(true)
    setError('')
    setSuccess('')

    try {
      await couponService.deleteCoupon(id)
      setSuccess('Coupon deleted successfully!')
      await loadCoupons()
      setTimeout(() => {
        setSuccess('')
      }, 5000)
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.message || 
                          err?.error ||
                          'Failed to delete coupon'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>Coupon Management</h2>
        <p className="text-muted mb-0">Create and manage discount coupons</p>
      </div>

      {success && (
        <div className="alert alert-success alert-dismissible fade show" role="alert">
          <i className="bi bi-check-circle me-2"></i>
          {success}
          <button
            type="button"
            className="btn-close"
            onClick={() => setSuccess('')}
            aria-label="Close"
          ></button>
        </div>
      )}

      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          <i className="bi bi-exclamation-circle me-2"></i>
          {error}
          <button
            type="button"
            className="btn-close"
            onClick={() => setError('')}
            aria-label="Close"
          ></button>
        </div>
      )}

      <div className="row">
        <div className="col-lg-8">
          <CouponForm 
            onSubmit={handleCreateCoupon} 
            isLoading={isLoading}
            initialData={editingCoupon}
            isEdit={!!editingCoupon}
          />
        </div>
        <div className="col-lg-4">
          <div className="card shadow">
            <div className="card-header bg-info text-white">
              <h6 className="mb-0">
                <i className="bi bi-info-circle me-2"></i>
                Coupon Guidelines
              </h6>
            </div>
            <div className="card-body">
              <ul className="list-unstyled mb-0">
                <li className="mb-2">
                  <i className="bi bi-check text-success me-2"></i>
                  <strong>Flat Discount:</strong> Fixed amount discount (e.g., ₹500)
                </li>
                <li className="mb-2">
                  <i className="bi bi-check text-success me-2"></i>
                  <strong>Percentage Discount:</strong> Percentage-based discount (e.g., 20%)
                </li>
                <li className="mb-2">
                  <i className="bi bi-check text-success me-2"></i>
                  <strong>Expiry Date:</strong> Coupon becomes invalid after this date
                </li>
                <li className="mb-0">
                  <i className="bi bi-check text-success me-2"></i>
                  <strong>Active Status:</strong> Only active coupons can be used
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-12">
          {isLoadingList ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <CouponTable 
              coupons={coupons} 
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminCoupons
