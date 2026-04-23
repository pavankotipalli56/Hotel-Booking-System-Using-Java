package com.hotel.booking.controller;

import com.hotel.booking.dto.AvailabilityRequest;
import com.hotel.booking.dto.AvailableRoomResponse;
import com.hotel.booking.service.AvailabilityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/availability")
public class AvailabilityController {
    
    @Autowired
    private AvailabilityService availabilityService;
    
    @PostMapping("/search")
    public ResponseEntity<?> searchAvailableRooms(@RequestBody AvailabilityRequest request) {
        try {
            List<AvailableRoomResponse> availableRooms = availabilityService.searchAvailableRooms(request);
            return ResponseEntity.ok(availableRooms);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Validation error: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("An error occurred while searching for available rooms: " + e.getMessage());
        }
    }
}
