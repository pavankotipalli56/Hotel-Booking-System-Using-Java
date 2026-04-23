package com.hotel.booking.service;

import com.hotel.booking.dto.CouponRequest;
import com.hotel.booking.dto.CouponResponse;
import com.hotel.booking.dto.CouponValidationRequest;
import com.hotel.booking.model.Coupon;
import com.hotel.booking.repository.CouponRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class CouponServiceImpl implements CouponService {

    @Autowired
    private CouponRepository couponRepository;

    @Override
    @Transactional
    public Coupon createCoupon(CouponRequest request) {
        if (request.getCode() == null || request.getCode().trim().isEmpty()) {
            throw new RuntimeException("Coupon code is required");
        }

        if (request.getDiscountType() == null || 
            (!request.getDiscountType().equals("FLAT") && !request.getDiscountType().equals("PERCENTAGE"))) {
            throw new RuntimeException("Discount type must be FLAT or PERCENTAGE");
        }

        if (request.getDiscountValue() == null || request.getDiscountValue() <= 0) {
            throw new RuntimeException("Discount value must be greater than 0");
        }

        if (request.getExpiryDate() == null) {
            throw new RuntimeException("Expiry date is required");
        }

        if (couponRepository.findByCode(request.getCode().trim().toUpperCase()).isPresent()) {
            throw new RuntimeException("Coupon code already exists");
        }

        Coupon coupon = new Coupon();
        coupon.setCode(request.getCode().trim().toUpperCase());
        coupon.setDiscountType(request.getDiscountType());
        coupon.setDiscountValue(request.getDiscountValue());
        coupon.setActive(true);
        coupon.setExpiryDate(request.getExpiryDate());

        return couponRepository.save(coupon);
    }

    @Override
    public List<Coupon> getAllCoupons() {
        return couponRepository.findAll();
    }

    @Override
    public List<Coupon> getActiveCoupons() {
        return couponRepository.findByActiveTrue();
    }

    @Override
    public Optional<Coupon> getCouponById(Long id) {
        return couponRepository.findById(id);
    }

    @Override
    @Transactional
    public Coupon updateCoupon(Long id, CouponRequest request) {
        Coupon coupon = couponRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Coupon not found with id: " + id));

        if (request.getDiscountType() == null || 
            (!request.getDiscountType().equals("FLAT") && !request.getDiscountType().equals("PERCENTAGE"))) {
            throw new RuntimeException("Discount type must be FLAT or PERCENTAGE");
        }

        if (request.getDiscountValue() == null || request.getDiscountValue() <= 0) {
            throw new RuntimeException("Discount value must be greater than 0");
        }

        if (request.getExpiryDate() == null) {
            throw new RuntimeException("Expiry date is required");
        }

        String newCode = request.getCode() != null ? request.getCode().trim().toUpperCase() : null;
        if (newCode != null && !newCode.equals(coupon.getCode())) {
            if (couponRepository.findByCode(newCode).isPresent()) {
                throw new RuntimeException("Coupon code already exists");
            }
            coupon.setCode(newCode);
        }

        if (request.getDiscountType() != null) {
            coupon.setDiscountType(request.getDiscountType());
        }
        if (request.getDiscountValue() != null) {
            coupon.setDiscountValue(request.getDiscountValue());
        }
        if (request.getExpiryDate() != null) {
            coupon.setExpiryDate(request.getExpiryDate());
        }

        return couponRepository.save(coupon);
    }

    @Override
    @Transactional
    public void deleteCoupon(Long id) {
        Coupon coupon = couponRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Coupon not found with id: " + id));
        couponRepository.delete(coupon);
    }

    @Override
    public CouponResponse validateAndApplyCoupon(CouponValidationRequest request) {
        if (request.getCode() == null || request.getCode().trim().isEmpty()) {
            throw new RuntimeException("Coupon code is required");
        }

        if (request.getBookingAmount() == null || request.getBookingAmount() <= 0) {
            throw new RuntimeException("Booking amount must be greater than 0");
        }

        Coupon coupon = couponRepository.findByCode(request.getCode().trim().toUpperCase())
                .orElseThrow(() -> new RuntimeException("Invalid coupon code"));

        if (!coupon.isActive()) {
            throw new RuntimeException("Coupon is not active");
        }

        if (coupon.getExpiryDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("Coupon has expired");
        }

        Double discountAmount = 0.0;
        if ("FLAT".equals(coupon.getDiscountType())) {
            discountAmount = coupon.getDiscountValue();
        } else if ("PERCENTAGE".equals(coupon.getDiscountType())) {
            discountAmount = request.getBookingAmount() * (coupon.getDiscountValue() / 100.0);
        }

        Double finalAmount = request.getBookingAmount() - discountAmount;

        if (finalAmount < 0) {
            finalAmount = 0.0;
            discountAmount = request.getBookingAmount();
        }

        CouponResponse response = new CouponResponse();
        response.setCode(coupon.getCode());
        response.setDiscountAmount(discountAmount);
        response.setFinalAmount(finalAmount);
        response.setMessage("Coupon applied successfully. Discount: ₹" + discountAmount);

        return response;
    }
}
