import React from 'react'

const RoomTable = ({ rooms, onEdit, onDelete, showActions = true }) => {
  const getStatusBadgeClass = (status) => {
    if (status === 'AVAILABLE') {
      return 'bg-success'
    } else if (status === 'BOOKED') {
      return 'bg-danger'
    }
    return 'bg-secondary'
  }

  return (
    <div className="card shadow">
      <div className="table-responsive">
        <table className="table table-hover mb-0">
          <thead style={{ backgroundColor: '#1a4d7a', color: '#ffffff' }}>
            <tr>
              <th>Room Number</th>
              <th>Room Type</th>
              <th>Price Per Night</th>
              <th>Status</th>
              {showActions && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {rooms && rooms.length > 0 ? (
              rooms.map((room) => (
                <tr key={room.id}>
                  <td>{room.roomNumber}</td>
                  <td>{room.roomType}</td>
                  <td>₹{room.pricePerNight?.toFixed(2)}</td>
                  <td>
                    <span className={`badge ${getStatusBadgeClass(room.status)}`}>
                      {room.status}
                    </span>
                  </td>
                  {showActions && (
                    <td>
                      <div className="btn-group btn-group-sm">
                        {onEdit && (
                          <button
                            className="btn btn-outline-primary"
                            onClick={() => onEdit(room)}
                            title="Edit Room"
                          >
                            <i className="bi bi-pencil"></i>
                          </button>
                        )}
                        {onDelete && (
                          <button
                            className="btn btn-outline-danger"
                            onClick={() => onDelete(room)}
                            title="Delete Room"
                          >
                            <i className="bi bi-trash"></i>
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={showActions ? 5 : 4} className="text-center text-secondary py-4">
                  No rooms available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default RoomTable
