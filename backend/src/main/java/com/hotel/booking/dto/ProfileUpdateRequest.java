package com.hotel.booking.dto;

public class ProfileUpdateRequest {
    
    private String name;
    
    public ProfileUpdateRequest() {
    }
    
    public ProfileUpdateRequest(String name) {
        this.name = name;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
}
