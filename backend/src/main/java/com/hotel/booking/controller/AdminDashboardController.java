package com.hotel.booking.controller;

import com.hotel.booking.dto.BookingSummaryResponse;
import com.hotel.booking.dto.DashboardStatsResponse;
import com.hotel.booking.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/dashboard")
public class AdminDashboardController {
    
    @Autowired
    private DashboardService dashboardService;
    
    @GetMapping("/stats")
    public ResponseEntity<DashboardStatsResponse> getDashboardStats() {
        try {
            DashboardStatsResponse stats = dashboardService.getDashboardStats();
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
    
    @GetMapping("/recent-bookings")
    public ResponseEntity<List<BookingSummaryResponse>> getRecentBookings() {
        try {
            List<BookingSummaryResponse> recentBookings = dashboardService.getRecentBookings();
            return ResponseEntity.ok(recentBookings);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
