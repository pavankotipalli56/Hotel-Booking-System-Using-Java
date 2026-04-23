import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import refundService from '../services/refundService'

const CancelRefundButton = ({ bookingCode, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const navigate = useNavigate()

  const handleCancelRefund = async () => {
    setIsLoading(true)
    try {
      const response = await refundService.cancelAndRefund(bookingCode)
      
      navigate('/user/refund/status', {
        state: {
          refund: response
        }
      })
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          err?.message ||
                          'Failed to process refund'
      alert(errorMessage)
      setIsLoading(false)
      setShowConfirm(false)
    }
  }

  if (showConfirm) {
    return (
      <div className="alert alert-warning mb-0">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <strong>Confirm Cancellation & Refund</strong>
            <p className="mb-0 small">This will cancel your booking and process a full refund.</p>
          </div>
          <div>
            <button
              className="btn btn-sm btn-danger me-2"
              onClick={handleCancelRefund}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-1"></span>
                  Processing...
                </>
              ) : (
                'Confirm'
              )}
            </button>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setShowConfirm(false)}
              disabled={isLoading}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <button
      className="btn btn-sm btn-outline-warning"
      onClick={() => setShowConfirm(true)}
      title="Cancel Booking & Request Refund"
    >
      <i className="bi bi-x-circle me-1"></i>
      Cancel & Refund
    </button>
  )
}

export default CancelRefundButton
