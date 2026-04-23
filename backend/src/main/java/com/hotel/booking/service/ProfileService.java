package com.hotel.booking.service;

import com.hotel.booking.dto.ChangePasswordRequest;
import com.hotel.booking.dto.ProfileResponse;
import com.hotel.booking.dto.ProfileUpdateRequest;

public interface ProfileService {
    
    ProfileResponse getProfile(String email);
    
    ProfileResponse updateProfile(String email, ProfileUpdateRequest request);
    
    void changePassword(String email, ChangePasswordRequest request);
}
