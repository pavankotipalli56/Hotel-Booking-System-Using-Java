package com.hotel.booking.repository;

import com.hotel.booking.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    
    List<Booking> findByUserId(Long userId);
    
    Optional<Booking> findByBookingCode(String bookingCode);
    
    long countByStatus(String status);
    
    List<Booking> findTop5ByOrderByCreatedAtDesc();
}
