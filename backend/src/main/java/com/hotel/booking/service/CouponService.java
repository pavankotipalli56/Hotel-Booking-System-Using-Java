package com.hotel.booking.service;

import com.hotel.booking.dto.CouponRequest;
import com.hotel.booking.dto.CouponResponse;
import com.hotel.booking.dto.CouponValidationRequest;
import com.hotel.booking.model.Coupon;

import java.util.List;
import java.util.Optional;

public interface CouponService {
    
    Coupon createCoupon(CouponRequest request);
    
    List<Coupon> getAllCoupons();
    
    List<Coupon> getActiveCoupons();
    
    Optional<Coupon> getCouponById(Long id);
    
    Coupon updateCoupon(Long id, CouponRequest request);
    
    void deleteCoupon(Long id);
    
    CouponResponse validateAndApplyCoupon(CouponValidationRequest request);
}
