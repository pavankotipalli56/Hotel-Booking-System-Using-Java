package com.hotel.booking.service;

import com.hotel.booking.dto.BookingSummaryResponse;
import com.hotel.booking.dto.DashboardStatsResponse;
import com.hotel.booking.model.Booking;
import com.hotel.booking.model.Payment;
import com.hotel.booking.model.Room;
import com.hotel.booking.repository.BookingRepository;
import com.hotel.booking.repository.PaymentRepository;
import com.hotel.booking.repository.RoomRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DashboardServiceImpl implements DashboardService {
    
    @Autowired
    private RoomRepository roomRepository;
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    @Override
    public DashboardStatsResponse getDashboardStats() {
        DashboardStatsResponse stats = new DashboardStatsResponse();
        
        long totalRooms = roomRepository.findAll().stream()
                .filter(Room::isActive)
                .count();
        stats.setTotalRooms(totalRooms);
        
        long availableRooms = roomRepository.countByStatus("AVAILABLE");
        stats.setAvailableRooms(availableRooms);
        
        long bookedRooms = roomRepository.countByStatus("BOOKED");
        stats.setBookedRooms(bookedRooms);
        
        long totalBookings = bookingRepository.count();
        stats.setTotalBookings(totalBookings);
        
        long confirmedBookings = bookingRepository.countByStatus("CONFIRMED");
        stats.setConfirmedBookings(confirmedBookings);
        
        long cancelledBookings = bookingRepository.countByStatus("CANCELLED");
        stats.setCancelledBookings(cancelledBookings);
        
        List<Payment> successfulPayments = paymentRepository.findByStatus("SUCCESS");
        double totalRevenue = successfulPayments.stream()
                .mapToDouble(Payment::getAmount)
                .sum();
        stats.setTotalRevenue(totalRevenue);
        
        return stats;
    }
    
    @Override
    public List<BookingSummaryResponse> getRecentBookings() {
        
        List<Booking> recentBookings = bookingRepository.findTop5ByOrderByCreatedAtDesc();
        
        return recentBookings.stream()
                .map(this::convertToSummary)
                .collect(Collectors.toList());
    }
    
    private BookingSummaryResponse convertToSummary(Booking booking) {
        BookingSummaryResponse summary = new BookingSummaryResponse();
        summary.setBookingCode(booking.getBookingCode());
        summary.setCustomerName(booking.getUser().getName());
        summary.setRoomNumber(booking.getRoom().getRoomNumber());
        summary.setAmount(booking.getTotalAmount());
        summary.setStatus(booking.getStatus());
        summary.setCreatedAt(booking.getCreatedAt().toString());
        return summary;
    }
}
