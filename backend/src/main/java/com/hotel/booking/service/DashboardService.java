package com.hotel.booking.service;

import com.hotel.booking.dto.BookingSummaryResponse;
import com.hotel.booking.dto.DashboardStatsResponse;

import java.util.List;

public interface DashboardService {
    
    DashboardStatsResponse getDashboardStats();
    
    List<BookingSummaryResponse> getRecentBookings();
}
