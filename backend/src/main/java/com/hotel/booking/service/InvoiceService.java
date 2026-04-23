package com.hotel.booking.service;

public interface InvoiceService {
    
    byte[] generateInvoice(String bookingCode, String userEmail);
}
