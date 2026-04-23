package com.hotel.booking.dto;

import java.time.LocalDate;

public class AvailabilityRequest {
    
    private LocalDate checkInDate;
    private LocalDate checkOutDate;
    private String roomType;
    
    public AvailabilityRequest() {
    }
    
    public AvailabilityRequest(LocalDate checkInDate, LocalDate checkOutDate, String roomType) {
        this.checkInDate = checkInDate;
        this.checkOutDate = checkOutDate;
        this.roomType = roomType;
    }
    
    public LocalDate getCheckInDate() {
        return checkInDate;
    }
    
    public void setCheckInDate(LocalDate checkInDate) {
        this.checkInDate = checkInDate;
    }
    
    public LocalDate getCheckOutDate() {
        return checkOutDate;
    }
    
    public void setCheckOutDate(LocalDate checkOutDate) {
        this.checkOutDate = checkOutDate;
    }
    
    public String getRoomType() {
        return roomType;
    }
    
    public void setRoomType(String roomType) {
        this.roomType = roomType;
    }
}
