package com.hotel.booking.dto;

public class ProfileResponse {
    
    private String name;
    private String email;
    private String role;
    private Boolean active;
    
    public ProfileResponse() {
    }
    
    public ProfileResponse(String name, String email, String role, Boolean active) {
        this.name = name;
        this.email = email;
        this.role = role;
        this.active = active;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public String getRole() {
        return role;
    }
    
    public void setRole(String role) {
        this.role = role;
    }
    
    public Boolean getActive() {
        return active;
    }
    
    public void setActive(Boolean active) {
        this.active = active;
    }
}
