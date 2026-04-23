package com.hotel.booking.dto;

public class PaymentResponse {
    
    private String paymentRef;
    private String bookingCode;
    private Double amount;
    private String status;
    private String message;
    
    public PaymentResponse() {
    }
    
    public PaymentResponse(String paymentRef, String bookingCode, Double amount, String status, String message) {
        this.paymentRef = paymentRef;
        this.bookingCode = bookingCode;
        this.amount = amount;
        this.status = status;
        this.message = message;
    }
    
    public String getPaymentRef() {
        return paymentRef;
    }
    
    public void setPaymentRef(String paymentRef) {
        this.paymentRef = paymentRef;
    }
    
    public String getBookingCode() {
        return bookingCode;
    }
    
    public void setBookingCode(String bookingCode) {
        this.bookingCode = bookingCode;
    }
    
    public Double getAmount() {
        return amount;
    }
    
    public void setAmount(Double amount) {
        this.amount = amount;
    }
    
    public String getStatus() {
        return status;
    }
    
    public void setStatus(String status) {
        this.status = status;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
}
