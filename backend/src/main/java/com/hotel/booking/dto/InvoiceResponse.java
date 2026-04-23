package com.hotel.booking.dto;

public class InvoiceResponse {
    
    private String bookingCode;
    private String customerName;
    private String customerEmail;
    private String roomNumber;
    private String roomType;
    private String checkInDate;
    private String checkOutDate;
    private Double pricePerNight;
    private Double totalAmount;
    private String paymentRef;
    private String invoiceDate;
    
    public InvoiceResponse() {
    }
    
    public InvoiceResponse(String bookingCode, String customerName, String customerEmail,
                          String roomNumber, String roomType, String checkInDate, String checkOutDate,
                          Double pricePerNight, Double totalAmount, String paymentRef, String invoiceDate) {
        this.bookingCode = bookingCode;
        this.customerName = customerName;
        this.customerEmail = customerEmail;
        this.roomNumber = roomNumber;
        this.roomType = roomType;
        this.checkInDate = checkInDate;
        this.checkOutDate = checkOutDate;
        this.pricePerNight = pricePerNight;
        this.totalAmount = totalAmount;
        this.paymentRef = paymentRef;
        this.invoiceDate = invoiceDate;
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
    
    public String getCustomerEmail() {
        return customerEmail;
    }
    
    public void setCustomerEmail(String customerEmail) {
        this.customerEmail = customerEmail;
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
    
    public Double getPricePerNight() {
        return pricePerNight;
    }
    
    public void setPricePerNight(Double pricePerNight) {
        this.pricePerNight = pricePerNight;
    }
    
    public Double getTotalAmount() {
        return totalAmount;
    }
    
    public void setTotalAmount(Double totalAmount) {
        this.totalAmount = totalAmount;
    }
    
    public String getPaymentRef() {
        return paymentRef;
    }
    
    public void setPaymentRef(String paymentRef) {
        this.paymentRef = paymentRef;
    }
    
    public String getInvoiceDate() {
        return invoiceDate;
    }
    
    public void setInvoiceDate(String invoiceDate) {
        this.invoiceDate = invoiceDate;
    }
}
