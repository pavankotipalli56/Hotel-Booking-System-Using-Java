package com.hotel.booking.service;

import com.hotel.booking.dto.RefundResponse;

public interface RefundService {
    
    RefundResponse cancelAndRefund(String bookingCode, String userEmail);
}
