package com.hotel.booking.service;

import com.hotel.booking.dto.RoomRequest;
import com.hotel.booking.dto.RoomResponse;

import java.util.List;

public interface RoomService {
    
    RoomResponse addRoom(RoomRequest request);
    
    RoomResponse updateRoom(Long id, RoomRequest request);
    
    void deleteRoom(Long id);
    
    List<RoomResponse> getAllRooms();
    
    List<RoomResponse> getAvailableRooms();
}
