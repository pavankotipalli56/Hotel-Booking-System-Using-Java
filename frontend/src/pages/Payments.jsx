import React, { useState, useEffect } from 'react'
import paymentService from '../services/paymentService'

const Payments = () => {
  const [payments, setPayments] = useState([])
  const [filteredPayments, setFilteredPayments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [filterStatus, setFilterStatus] = useState('ALL')

  useEffect(() => {
    
    const userRole = localStorage.getItem('userRole')
    const userEmail = localStorage.getItem('userEmail')
    
    if (!userRole || !userEmail) {
      setError('Please login to view payments')
      setIsLoading(false)
      setTimeout(() => {
        window.location.href = '/login'
      }, 2000)
      return
    }

    if (userRole !== 'ADMIN') {
      setError('Access denied. Admin privileges required.')
      setIsLoading(false)
      return
    }

    loadPayments()
  }, [])

  useEffect(() => {
    applyFilter()
  }, [filterStatus, payments])

  const loadPayments = async () => {
    setIsLoading(true)
    setError('')

    try {
      const data = await paymentService.getAllPayments()
      setPayments(data)
      setFilteredPayments(data)
    } catch (err) {
      const errorMessage = typeof err === 'string' ? err : 
                          err?.response?.data || 
                          err?.message ||
                          'Failed to load payments'
      setError(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const applyFilter = () => {
    if (filterStatus === 'ALL') {
      setFilteredPayments(payments)
    } else {
      const filtered = payments.filter(payment => 
        payment.status?.toUpperCase() === filterStatus.toUpperCase()
      )
      setFilteredPayments(filtered)
    }
  }

  const handleFilterChange = (e) => {
    setFilterStatus(e.target.value)
  }

  const handleExport = () => {
    
    const headers = ['Payment Reference', 'Booking Code', 'Amount', 'Status', 'Message']
    const rows = filteredPayments.map(payment => [
      payment.paymentRef || '',
      payment.bookingCode || '',
      payment.amount || 0,
      payment.status || '',
      payment.message || ''
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', `payments_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const getStatusBadge = (status) => {
    if (status === 'SUCCESS') {
      return <span className="badge bg-success">Success</span>
    } else if (status === 'FAILED') {
      return <span className="badge bg-danger">Failed</span>
    }
    return <span className="badge bg-secondary">{status}</span>
  }

  const totalRevenue = filteredPayments
    .filter(p => p.status === 'SUCCESS')
    .reduce((sum, p) => sum + (p.amount || 0), 0)
  
  const pendingAmount = filteredPayments
    .filter(p => p.status === 'FAILED')
    .reduce((sum, p) => sum + (p.amount || 0), 0)
  
  const successfulPayments = filteredPayments.filter(p => p.status === 'SUCCESS').length
  const failedPayments = filteredPayments.filter(p => p.status === 'FAILED').length

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>Payments Management</h2>
            <p className="text-muted mb-0">View and manage all payment transactions</p>
          </div>
          <div>
            <button
              className="btn btn-primary me-2"
              style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
              onClick={handleExport}
              disabled={filteredPayments.length === 0}
            >
              <i className="bi bi-download me-2"></i>
              Export CSV
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="row mb-4">
        <div className="col-md-3 col-sm-6 mb-3">
          <div className="card shadow">
            <div className="card-body bg-primary text-white">
              <h6 className="mb-2" style={{ opacity: 0.9 }}>Total Revenue</h6>
              <h4 className="mb-0 fw-bold">₹{totalRevenue.toFixed(2)}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6 mb-3">
          <div className="card shadow">
            <div className="card-body bg-warning text-dark">
              <h6 className="mb-2" style={{ opacity: 0.9 }}>Pending Amount</h6>
              <h4 className="mb-0 fw-bold">₹{pendingAmount.toFixed(2)}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6 mb-3">
          <div className="card shadow">
            <div className="card-body bg-success text-white">
              <h6 className="mb-2" style={{ opacity: 0.9 }}>Successful</h6>
              <h4 className="mb-0 fw-bold">{successfulPayments}</h4>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6 mb-3">
          <div className="card shadow">
            <div className="card-body bg-danger text-white">
              <h6 className="mb-2" style={{ opacity: 0.9 }}>Failed</h6>
              <h4 className="mb-0 fw-bold">{failedPayments}</h4>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow mb-4">
        <div className="card-body">
          <div className="row align-items-center">
            <div className="col-md-4">
              <label htmlFor="statusFilter" className="form-label">Filter by Status</label>
              <select
                className="form-select"
                id="statusFilter"
                value={filterStatus}
                onChange={handleFilterChange}
              >
                <option value="ALL">All Payments</option>
                <option value="SUCCESS">Success</option>
                <option value="FAILED">Failed</option>
              </select>
            </div>
            <div className="col-md-8 d-flex align-items-end">
              <p className="mb-0 text-muted">
                Showing {filteredPayments.length} of {payments.length} payment(s)
              </p>
            </div>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : filteredPayments.length > 0 ? (
        <div className="card shadow">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead style={{ backgroundColor: '#f8f9fa' }}>
                  <tr>
                    <th>Payment Reference</th>
                    <th>Booking Code</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredPayments.map((payment) => (
                    <tr key={payment.paymentRef}>
                      <td>
                        <strong>{payment.paymentRef}</strong>
                      </td>
                      <td>{payment.bookingCode}</td>
                      <td>₹{payment.amount?.toFixed(2) || '0.00'}</td>
                      <td>{getStatusBadge(payment.status)}</td>
                      <td>{payment.message || 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="card shadow">
          <div className="card-body text-center py-5">
            <i className="bi bi-inbox" style={{ fontSize: '4rem', color: '#6c757d' }}></i>
            <h5 className="mt-3 text-muted">No Payments Found</h5>
            <p className="text-muted">
              {filterStatus !== 'ALL' 
                ? `No ${filterStatus.toLowerCase()} payments found.` 
                : 'No payments found.'}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Payments
