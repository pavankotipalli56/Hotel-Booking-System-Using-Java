package com.hotel.booking.controller;

import com.hotel.booking.dto.RefundResponse;
import com.hotel.booking.service.RefundService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/refund")
public class RefundController {
    
    @Autowired
    private RefundService refundService;
    
    @PutMapping("/cancel/{bookingCode}")
    public ResponseEntity<?> cancelAndRefund(@PathVariable String bookingCode, Authentication authentication) {
        try {
            
            String userEmail = getEmailFromAuthentication(authentication);
            
            RefundResponse response = refundService.cancelAndRefund(bookingCode, userEmail);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("An error occurred while processing refund: " + e.getMessage());
        }
    }
    
    private String getEmailFromAuthentication(Authentication authentication) {
        if (authentication != null && authentication.getPrincipal() instanceof UserDetails) {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            return userDetails.getUsername(); 
        }
        throw new RuntimeException("User not authenticated");
    }
}
