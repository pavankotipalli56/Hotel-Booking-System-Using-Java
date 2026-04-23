import React from 'react'

export const DataTable = ({ columns, data, actions, onAction }) => {
  return (
    <div className="card fade-in">
      <div className="table-responsive">
        <table className="table table-hover mb-0">
          <thead>
            <tr>
              {columns.map((col, index) => (
                <th key={index}>{col.label}</th>
              ))}
              {actions && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {data && data.length > 0 ? (
              data.map((row, rowIndex) => (
                <tr key={rowIndex} className="stagger-item">
                  {columns.map((col, colIndex) => (
                    <td key={colIndex}>
                      {col.render ? col.render(row[col.key], row) : row[col.key]}
                    </td>
                  ))}
                  {actions && (
                    <td>
                      <div className="btn-group btn-group-sm">
                        {actions.map((action, actionIndex) => (
                          <button
                            key={actionIndex}
                            className={`btn btn-${action.variant || 'outline-primary'}`}
                            onClick={() => onAction && onAction(action.type, row)}
                            title={action.label}
                          >
                            <i className={`bi ${action.icon}`}></i>
                          </button>
                        ))}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + (actions ? 1 : 0)} className="text-center text-secondary py-4">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export const BookingTable = ({ bookings, onView, onEdit, onCancel }) => {
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'roomName', label: 'Room' },
    { key: 'guestName', label: 'Guest' },
    { key: 'checkIn', label: 'Check-in' },
    { key: 'checkOut', label: 'Check-out' },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => (
        <span className={`badge bg-${value === 'confirmed' ? 'success' : value === 'pending' ? 'warning' : 'danger'}`}>
          {value}
        </span>
      )
    },
    { key: 'total', label: 'Total', render: (value) => `₹${value}` }
  ]

  const actions = [
    { type: 'view', icon: 'bi-eye', variant: 'outline-primary', label: 'View' },
    { type: 'edit', icon: 'bi-pencil', variant: 'outline-secondary', label: 'Edit' },
    { type: 'cancel', icon: 'bi-x-circle', variant: 'outline-danger', label: 'Cancel' }
  ]

  return (
    <DataTable
      columns={columns}
      data={bookings}
      actions={actions}
      onAction={(type, row) => {
        if (type === 'view' && onView) onView(row)
        if (type === 'edit' && onEdit) onEdit(row)
        if (type === 'cancel' && onCancel) onCancel(row)
      }}
    />
  )
}

export const RoomTable = ({ rooms, onView, onEdit, onDelete }) => {
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Room Name' },
    { key: 'type', label: 'Type' },
    { key: 'capacity', label: 'Capacity' },
    { key: 'price', label: 'Price', render: (value) => `₹${value}/night` },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => (
        <span className={`badge bg-${value === 'available' ? 'success' : 'danger'}`}>
          {value}
        </span>
      )
    }
  ]

  const actions = [
    { type: 'view', icon: 'bi-eye', variant: 'outline-primary', label: 'View' },
    { type: 'edit', icon: 'bi-pencil', variant: 'outline-secondary', label: 'Edit' },
    { type: 'delete', icon: 'bi-trash', variant: 'outline-danger', label: 'Delete' }
  ]

  return (
    <DataTable
      columns={columns}
      data={rooms}
      actions={actions}
      onAction={(type, row) => {
        if (type === 'view' && onView) onView(row)
        if (type === 'edit' && onEdit) onEdit(row)
        if (type === 'delete' && onDelete) onDelete(row)
      }}
    />
  )
}
