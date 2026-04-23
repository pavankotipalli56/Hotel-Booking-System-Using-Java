package com.hotel.booking.service;

import com.hotel.booking.dto.RoomRequest;
import com.hotel.booking.dto.RoomResponse;
import com.hotel.booking.model.Room;
import com.hotel.booking.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class RoomServiceImpl implements RoomService {
    
    @Autowired
    private RoomRepository roomRepository;
    
    @Override
    public RoomResponse addRoom(RoomRequest request) {
        
        if (request.getRoomNumber() == null || request.getRoomNumber().trim().isEmpty()) {
            throw new IllegalArgumentException("Room number is required");
        }
        
        Optional<Room> existingRoom = roomRepository.findByRoomNumber(request.getRoomNumber().trim());
        if (existingRoom.isPresent()) {
            throw new RuntimeException("Room number already exists: " + request.getRoomNumber());
        }
        
        if (request.getRoomType() == null || request.getRoomType().trim().isEmpty()) {
            throw new IllegalArgumentException("Room type is required");
        }
        
        String roomType = request.getRoomType().trim().toUpperCase();
        if (!roomType.equals("SINGLE") && !roomType.equals("DOUBLE") && !roomType.equals("DELUXE")) {
            throw new IllegalArgumentException("Invalid room type. Must be SINGLE, DOUBLE, or DELUXE");
        }
        
        if (request.getPricePerNight() == null || request.getPricePerNight() <= 0) {
            throw new IllegalArgumentException("Price per night must be greater than 0");
        }
        
        Room room = new Room();
        room.setRoomNumber(request.getRoomNumber().trim());
        room.setRoomType(roomType);
        room.setPricePerNight(request.getPricePerNight());
        room.setStatus("AVAILABLE");
        room.setDescription(request.getDescription() != null ? request.getDescription().trim() : null);
        room.setActive(true);
        
        Room savedRoom = roomRepository.save(room);
        return convertToResponse(savedRoom);
    }
    
    @Override
    public RoomResponse updateRoom(Long id, RoomRequest request) {
        if (id == null) {
            throw new IllegalArgumentException("Room ID is required");
        }
        
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found with ID: " + id));
        
        if (!room.isActive()) {
            throw new RuntimeException("Cannot update inactive room");
        }
        
        if (request.getRoomNumber() != null && !request.getRoomNumber().trim().isEmpty()) {
            String newRoomNumber = request.getRoomNumber().trim();
            if (!newRoomNumber.equals(room.getRoomNumber())) {
                Optional<Room> existingRoom = roomRepository.findByRoomNumber(newRoomNumber);
                if (existingRoom.isPresent()) {
                    throw new RuntimeException("Room number already exists: " + newRoomNumber);
                }
                room.setRoomNumber(newRoomNumber);
            }
        }
        
        if (request.getRoomType() != null && !request.getRoomType().trim().isEmpty()) {
            String roomType = request.getRoomType().trim().toUpperCase();
            if (!roomType.equals("SINGLE") && !roomType.equals("DOUBLE") && !roomType.equals("DELUXE")) {
                throw new IllegalArgumentException("Invalid room type. Must be SINGLE, DOUBLE, or DELUXE");
            }
            room.setRoomType(roomType);
        }
        
        if (request.getPricePerNight() != null) {
            if (request.getPricePerNight() <= 0) {
                throw new IllegalArgumentException("Price per night must be greater than 0");
            }
            room.setPricePerNight(request.getPricePerNight());
        }
        
        if (request.getDescription() != null) {
            room.setDescription(request.getDescription().trim());
        }
        
        Room updatedRoom = roomRepository.save(room);
        return convertToResponse(updatedRoom);
    }
    
    @Override
    public void deleteRoom(Long id) {
        if (id == null) {
            throw new IllegalArgumentException("Room ID is required");
        }
        
        Room room = roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found with ID: " + id));
        
        room.setActive(false);
        roomRepository.save(room);
    }
    
    @Override
    public List<RoomResponse> getAllRooms() {
        List<Room> rooms = roomRepository.findAll();
        return rooms.stream()
                .filter(Room::isActive)
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Override
    public List<RoomResponse> getAvailableRooms() {
        List<Room> availableRooms = roomRepository.findByStatus("AVAILABLE");
        return availableRooms.stream()
                .filter(Room::isActive)
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    private RoomResponse convertToResponse(Room room) {
        RoomResponse response = new RoomResponse();
        response.setId(room.getId());
        response.setRoomNumber(room.getRoomNumber());
        response.setRoomType(room.getRoomType());
        response.setPricePerNight(room.getPricePerNight());
        response.setStatus(room.getStatus());
        response.setDescription(room.getDescription());
        return response;
    }
}
