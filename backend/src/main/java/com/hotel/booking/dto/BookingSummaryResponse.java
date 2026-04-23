package com.hotel.booking.dto;

public class BookingSummaryResponse {
    
    private String bookingCode;
    private String customerName;
    private String roomNumber;
    private Double amount;
    private String status;
    private String createdAt;
    
    public BookingSummaryResponse() {
    }
    
    public BookingSummaryResponse(String bookingCode, String customerName, String roomNumber, 
                                  Double amount, String status, String createdAt) {
        this.bookingCode = bookingCode;
        this.customerName = customerName;
        this.roomNumber = roomNumber;
        this.amount = amount;
        this.status = status;
        this.createdAt = createdAt;
    }
    
    public String getBookingCode() {
        return bookingCode;
    }
    
    public void setBookingCode(String bookingCode) {
        this.bookingCode = bookingCode;
    }
    
    public String getCustomerName() {
        return customerName;
    }
    
    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }
    
    public String getRoomNumber() {
        return roomNumber;
    }
    
    public void setRoomNumber(String roomNumber) {
        this.roomNumber = roomNumber;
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
    
    public String getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(String createdAt) {
        this.createdAt = createdAt;
    }
}
