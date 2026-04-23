import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import AvailableRoomCard from '../components/AvailableRoomCard'

const SearchResults = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { rooms, searchParams } = location.state || { rooms: [], searchParams: {} }

  const handleNewSearch = () => {
    navigate('/user/search')
  }

  return (
    <div className="container-fluid">
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h2 className="fw-bold" style={{ color: '#1a4d7a' }}>Search Results</h2>
            {searchParams.checkInDate && searchParams.checkOutDate && (
              <p className="text-muted mb-0">
                <i className="bi bi-calendar me-2"></i>
                {searchParams.checkInDate} to {searchParams.checkOutDate}
                {searchParams.roomType && searchParams.roomType !== 'ALL' && (
                  <span className="ms-2">
                    | Room Type: {searchParams.roomType}
                  </span>
                )}
              </p>
            )}
          </div>
          <button
            className="btn btn-outline-primary"
            onClick={handleNewSearch}
          >
            <i className="bi bi-arrow-left me-2"></i>
            New Search
          </button>
        </div>
      </div>

      {rooms && rooms.length > 0 ? (
        <div className="row">
          <div className="col-12">
            <p className="text-muted mb-3">
              Found {rooms.length} available room{rooms.length !== 1 ? 's' : ''}
            </p>
            {rooms.map((room) => (
              <AvailableRoomCard
                key={room.roomId}
                room={room}
                checkInDate={searchParams.checkInDate}
                checkOutDate={searchParams.checkOutDate}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="row">
          <div className="col-12">
            <div className="card shadow">
              <div className="card-body text-center py-5">
                <i className="bi bi-inbox" style={{ fontSize: '4rem', color: '#6c757d' }}></i>
                <h4 className="mt-3 text-muted">No Rooms Available</h4>
                <p className="text-muted">
                  Sorry, no rooms are available for the selected dates and criteria.
                </p>
                <button
                  className="btn btn-primary mt-3"
                  style={{ backgroundColor: '#1a4d7a', borderColor: '#1a4d7a' }}
                  onClick={handleNewSearch}
                >
                  <i className="bi bi-search me-2"></i>
                  Try Different Dates
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SearchResults
