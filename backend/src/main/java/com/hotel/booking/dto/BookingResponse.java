package com.hotel.booking.dto;

public class BookingResponse {
    
    private String bookingCode;
    private String roomNumber;
    private String roomType;
    private String checkInDate;
    private String checkOutDate;
    private Double totalAmount;
    private String status;
    private String customerName;
    private Boolean hasSuccessfulPayment;
    
    public BookingResponse() {
    }
    
    public BookingResponse(String bookingCode, String roomNumber, String roomType, 
                          String checkInDate, String checkOutDate, Double totalAmount, String status) {
        this.bookingCode = bookingCode;
        this.roomNumber = roomNumber;
        this.roomType = roomType;
        this.checkInDate = checkInDate;
        this.checkOutDate = checkOutDate;
        this.totalAmount = totalAmount;
        this.status = status;
    }
    
    public String getBookingCode() {
        return bookingCode;
    }
    
    public void setBookingCode(String bookingCode) {
        this.bookingCode = bookingCode;
    }
    
    public String getRoomNumber() {
        return roomNumber;
    }
    
    public void setRoomNumber(String roomNumber) {
        this.roomNumber = roomNumber;
    }
    
    public String getRoomType() {
        return roomType;
    }
    
    public void setRoomType(String roomType) {
        this.roomType = roomType;
    }
    
    public String getCheckInDate() {
        return checkInDate;
    }
    
    public void setCheckInDate(String checkInDate) {
        this.checkInDate = checkInDate;
    }
    
    public String getCheckOutDate() {
        return checkOutDate;
    }
    
    public void setCheckOutDate(String checkOutDate) {
        this.checkOutDate = checkOutDate;
    }
    
    public Double getTotalAmount() {
        return totalAmount;
    }
    
    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }
    
    public String getStatus() {
        return status;
    }
    
    public void setStatus(String status) {
        this.status = status;
    }
    
    public String getCustomerName() {
        return customerName;
    }
    
    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }
    
    public Boolean getHasSuccessfulPayment() {
        return hasSuccessfulPayment;
    }
    
    public void setHasSuccessfulPayment(Boolean hasSuccessfulPayment) {
        this.hasSuccessfulPayment = hasSuccessfulPayment;
    }
}
