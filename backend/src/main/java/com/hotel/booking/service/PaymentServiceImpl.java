package com.hotel.booking.service;

import com.hotel.booking.dto.PaymentRequest;
import com.hotel.booking.dto.PaymentResponse;
import com.hotel.booking.model.Booking;
import com.hotel.booking.model.Payment;
import com.hotel.booking.repository.BookingRepository;
import com.hotel.booking.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class PaymentServiceImpl implements PaymentService {
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Override
    @Transactional
    public PaymentResponse initiatePayment(PaymentRequest request) {
        
        if (request.getBookingCode() == null || request.getBookingCode().trim().isEmpty()) {
            throw new IllegalArgumentException("Booking code is required");
        }
        
        if (request.getAmount() == null) {
            throw new IllegalArgumentException("Amount is required");
        }
        
        if (request.getPaymentMethod() == null || request.getPaymentMethod().trim().isEmpty()) {
            throw new IllegalArgumentException("Payment method is required");
        }
        
        String paymentMethod = request.getPaymentMethod().trim().toUpperCase();
        if (!paymentMethod.equals("CARD") && !paymentMethod.equals("UPI") && !paymentMethod.equals("NETBANKING")) {
            throw new IllegalArgumentException("Invalid payment method. Allowed: CARD, UPI, NETBANKING");
        }
        
        Booking booking = bookingRepository.findByBookingCode(request.getBookingCode())
                .orElseThrow(() -> new RuntimeException("Booking not found with code: " + request.getBookingCode()));
        
        if ("CANCELLED".equals(booking.getStatus())) {
            throw new RuntimeException("Cannot process payment for a cancelled booking");
        }
        
        if (paymentRepository.findByBookingCode(request.getBookingCode()).isPresent()) {
            throw new RuntimeException("Payment already exists for this booking");
        }
        
        if (!request.getAmount().equals(booking.getTotalAmount())) {
            throw new RuntimeException("Payment amount does not match booking amount");
        }
        
        String paymentRef = generateUniquePaymentRef();
        
        String paymentStatus;
        String message;
        
        if (request.getAmount() > 0) {
            paymentStatus = "SUCCESS";
            message = "Payment successful";
            
            booking.setStatus("CONFIRMED");
            bookingRepository.save(booking);
        } else {
            paymentStatus = "FAILED";
            message = "Payment failed: Invalid amount";
            
        }
        
        Payment payment = new Payment();
        payment.setPaymentRef(paymentRef);
        payment.setBookingCode(request.getBookingCode());
        payment.setAmount(request.getAmount());
        payment.setPaymentMethod(paymentMethod);
        payment.setStatus(paymentStatus);
        payment.setRefundStatus("NOT_APPLICABLE");
        
        payment = paymentRepository.save(payment);
        
        PaymentResponse response = new PaymentResponse();
        response.setPaymentRef(payment.getPaymentRef());
        response.setBookingCode(payment.getBookingCode());
        response.setAmount(payment.getAmount());
        response.setStatus(payment.getStatus());
        response.setMessage(message);
        
        return response;
    }
    
    @Override
    public List<PaymentResponse> getAllPayments() {
        List<Payment> payments = paymentRepository.findAll();
        return payments.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Override
    public List<PaymentResponse> getPaymentsByStatus(String status) {
        if (status == null || status.trim().isEmpty()) {
            return getAllPayments();
        }
        
        List<Payment> payments = paymentRepository.findByStatus(status.trim().toUpperCase());
        return payments.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    private String generateUniquePaymentRef() {
        String paymentRef;
        do {
            
            paymentRef = "PAY" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        } while (paymentRepository.findByPaymentRef(paymentRef).isPresent());
        
        return paymentRef;
    }
    
    private PaymentResponse convertToResponse(Payment payment) {
        PaymentResponse response = new PaymentResponse();
        response.setPaymentRef(payment.getPaymentRef());
        response.setBookingCode(payment.getBookingCode());
        response.setAmount(payment.getAmount());
        response.setStatus(payment.getStatus());
        response.setMessage("Payment " + payment.getStatus().toLowerCase());
        return response;
    }
}
