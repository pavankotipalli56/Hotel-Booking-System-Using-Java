package com.hotel.booking.service;

import com.hotel.booking.dto.RefundResponse;
import com.hotel.booking.model.Booking;
import com.hotel.booking.model.Payment;
import com.hotel.booking.model.Room;
import com.hotel.booking.model.User;
import com.hotel.booking.repository.BookingRepository;
import com.hotel.booking.repository.PaymentRepository;
import com.hotel.booking.repository.RoomRepository;
import com.hotel.booking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class RefundServiceImpl implements RefundService {
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    @Autowired
    private RoomRepository roomRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Override
    @Transactional
    public RefundResponse cancelAndRefund(String bookingCode, String userEmail) {
        
        Booking booking = bookingRepository.findByBookingCode(bookingCode)
                .orElseThrow(() -> new RuntimeException("Booking not found with code: " + bookingCode));
        
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (!user.getRole().equals("ADMIN") && !booking.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You are not authorized to cancel this booking");
        }
        
        if ("CANCELLED".equals(booking.getStatus())) {
            throw new RuntimeException("Booking is already cancelled");
        }
        
        if (!"CONFIRMED".equals(booking.getStatus())) {
            throw new RuntimeException("Refund can only be processed for confirmed bookings");
        }
        
        Optional<Payment> paymentOpt = paymentRepository.findByBookingCode(bookingCode);
        
        if (!paymentOpt.isPresent()) {
            throw new RuntimeException("No payment found for this booking");
        }
        
        Payment payment = paymentOpt.get();
        
        if (!"SUCCESS".equals(payment.getStatus())) {
            throw new RuntimeException("Refund can only be processed for successful payments");
        }
        
        if ("REFUNDED".equals(payment.getRefundStatus())) {
            throw new RuntimeException("Payment has already been refunded");
        }
        
        Double refundAmount = payment.getAmount();
        
        booking.setStatus("CANCELLED");
        bookingRepository.save(booking);
        
        Room room = booking.getRoom();
        room.setStatus("AVAILABLE");
        roomRepository.save(room);
        
        payment.setRefundStatus("REFUNDED");
        paymentRepository.save(payment);
        
        RefundResponse response = new RefundResponse();
        response.setBookingCode(bookingCode);
        response.setRefundAmount(refundAmount);
        response.setRefundStatus("REFUNDED");
        response.setMessage("Refund processed successfully. Amount: ₹" + refundAmount);
        
        return response;
    }
}
