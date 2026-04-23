package com.hotel.booking.service;

import com.hotel.booking.dto.BookingRequest;
import com.hotel.booking.dto.BookingResponse;

import java.util.List;

public interface BookingService {
    
    BookingResponse createBooking(BookingRequest request, String customerEmail);
    
    List<BookingResponse> getBookingsByCustomer(String customerEmail);
    
    List<BookingResponse> getAllBookings();
    
    BookingResponse cancelBooking(String bookingCode, String userEmail);
}
