package com.hotel.booking.dto;

public class RefundResponse {
    
    private String bookingCode;
    private Double refundAmount;
    private String refundStatus;
    private String message;
    
    public RefundResponse() {
    }
    
    public RefundResponse(String bookingCode, Double refundAmount, String refundStatus, String message) {
        this.bookingCode = bookingCode;
        this.refundAmount = refundAmount;
        this.refundStatus = refundStatus;
        this.message = message;
    }
    
    public String getBookingCode() {
        return bookingCode;
    }
    
    public void setBookingCode(String bookingCode) {
        this.bookingCode = bookingCode;
    }
    
    public Double getRefundAmount() {
        return refundAmount;
    }
    
    public void setRefundAmount(Double refundAmount) {
        this.refundAmount = refundAmount;
    }
    
    public String getRefundStatus() {
        return refundStatus;
    }
    
    public void setRefundStatus(String refundStatus) {
        this.refundStatus = refundStatus;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
    }
}
