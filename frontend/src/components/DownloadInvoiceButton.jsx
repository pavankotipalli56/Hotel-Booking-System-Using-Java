import React, { useState } from 'react'
import invoiceService from '../services/invoiceService'

const DownloadInvoiceButton = ({ bookingCode, bookingStatus, hasSuccessfulPayment }) => {
  const [isLoading, setIsLoading] = useState(false)

  const handleDownload = async () => {
    
    if (bookingStatus !== 'CONFIRMED') {
      alert('Invoice can only be generated for confirmed bookings')
      return
    }
    
    if (!hasSuccessfulPayment) {
      alert('Invoice can only be generated for bookings with successful payment')
      return
    }

    setIsLoading(true)
    try {
      await invoiceService.downloadInvoice(bookingCode)
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.message ||
                          'Failed to download invoice'
      alert(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const getTooltip = () => {
    if (bookingStatus !== 'CONFIRMED') {
      return 'Invoice can only be generated for confirmed bookings'
    }
    if (!hasSuccessfulPayment) {
      return 'Invoice can only be generated for bookings with successful payment'
    }
    return 'Download Invoice'
  }

  return (
    <button
      className="btn btn-sm btn-primary"
      onClick={handleDownload}
      disabled={isLoading}
      title={getTooltip()}
    >
      {isLoading ? (
        <>
          <span className="spinner-border spinner-border-sm me-1"></span>
          Downloading...
        </>
      ) : (
        <>
          <i className="bi bi-download me-1"></i>
          Download Invoice
        </>
      )}
    </button>
  )
}

export default DownloadInvoiceButton
