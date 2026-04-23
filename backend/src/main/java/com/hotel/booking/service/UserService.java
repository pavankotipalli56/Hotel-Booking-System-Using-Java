package com.hotel.booking.service;

import com.hotel.booking.dto.LoginRequest;
import com.hotel.booking.dto.LoginResponse;
import com.hotel.booking.dto.RegisterRequest;
import com.hotel.booking.model.User;

public interface UserService {
    
    User registerCustomer(RegisterRequest request);
    
    LoginResponse authenticate(LoginRequest request);
    
    User findByEmail(String email);
}
