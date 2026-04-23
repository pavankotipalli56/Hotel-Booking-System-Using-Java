package com.hotel.booking.service;

import com.hotel.booking.dto.AvailabilityRequest;
import com.hotel.booking.dto.AvailableRoomResponse;

import java.util.List;

public interface AvailabilityService {
    
    List<AvailableRoomResponse> searchAvailableRooms(AvailabilityRequest request);
}
