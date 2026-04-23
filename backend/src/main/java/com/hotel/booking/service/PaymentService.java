package com.hotel.booking.service;

import com.hotel.booking.dto.PaymentRequest;
import com.hotel.booking.dto.PaymentResponse;

import java.util.List;

public interface PaymentService {
    
    PaymentResponse initiatePayment(PaymentRequest request);
    
    List<PaymentResponse> getAllPayments();
    
    List<PaymentResponse> getPaymentsByStatus(String status);
}
