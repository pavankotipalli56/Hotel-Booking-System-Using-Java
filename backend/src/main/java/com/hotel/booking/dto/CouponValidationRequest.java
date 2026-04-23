package com.hotel.booking.dto;

public class CouponValidationRequest {
    
    private String code;
    private Double bookingAmount;

    public CouponValidationRequest() {}

    public CouponValidationRequest(String code, Double bookingAmount) {
        this.code = code;
        this.bookingAmount = bookingAmount;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public Double getBookingAmount() {
        return bookingAmount;
    }

    public void setBookingAmount(Double bookingAmount) {
        this.bookingAmount = bookingAmount;
    }
}
