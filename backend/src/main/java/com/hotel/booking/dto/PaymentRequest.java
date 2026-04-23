package com.hotel.booking.dto;

public class PaymentRequest {
    
    private String bookingCode;
    private Double amount;
    private String paymentMethod;
    
    public PaymentRequest() {
    }
    
    public PaymentRequest(String bookingCode, Double amount, String paymentMethod) {
        this.bookingCode = bookingCode;
        this.amount = amount;
        this.paymentMethod = paymentMethod;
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
    
    public String getPaymentMethod() {
        return paymentMethod;
    }
    
    public void setPaymentMethod(String paymentMethod) {
        this.paymentMethod = paymentMethod;
    }
}
