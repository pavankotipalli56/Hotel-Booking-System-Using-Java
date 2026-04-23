package com.hotel.booking.service;

import com.hotel.booking.dto.AvailabilityRequest;
import com.hotel.booking.dto.AvailableRoomResponse;
import com.hotel.booking.model.Room;
import com.hotel.booking.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AvailabilityServiceImpl implements AvailabilityService {
    
    @Autowired
    private RoomRepository roomRepository;
    
    @Override
    public List<AvailableRoomResponse> searchAvailableRooms(AvailabilityRequest request) {
        
        if (request.getCheckInDate() == null) {
            throw new IllegalArgumentException("Check-in date is required");
        }
        
        if (request.getCheckOutDate() == null) {
            throw new IllegalArgumentException("Check-out date is required");
        }
        
        LocalDate checkIn = request.getCheckInDate();
        LocalDate checkOut = request.getCheckOutDate();
        LocalDate today = LocalDate.now();
        
        if (checkIn.isBefore(today)) {
            throw new IllegalArgumentException("Check-in date cannot be in the past");
        }
        
        if (checkOut.isBefore(checkIn) || checkOut.isEqual(checkIn)) {
            throw new IllegalArgumentException("Check-out date must be after check-in date");
        }
        
        List<Room> availableRooms;
        
        if (request.getRoomType() != null && !request.getRoomType().trim().isEmpty()) {
            
            String roomType = request.getRoomType().trim().toUpperCase();
            availableRooms = roomRepository.findByStatusAndRoomType("AVAILABLE", roomType);
        } else {
            
            availableRooms = roomRepository.findByStatus("AVAILABLE");
        }
        
        return availableRooms.stream()
                .filter(Room::isActive)
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    private AvailableRoomResponse convertToResponse(Room room) {
        AvailableRoomResponse response = new AvailableRoomResponse();
        response.setRoomId(room.getId());
        response.setRoomNumber(room.getRoomNumber());
        response.setRoomType(room.getRoomType());
        response.setPricePerNight(room.getPricePerNight());
        return response;
    }
}
