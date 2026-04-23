package com.hotel.booking.controller;

import com.hotel.booking.model.User;
import com.hotel.booking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/admin")
public class AdminSetupController {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @PostMapping("/create-admin")
    public ResponseEntity<?> createAdmin(@RequestBody AdminRequest request) {
        try {
            
            var existingUser = userRepository.findByEmail(request.getEmail().trim().toLowerCase());
            
            if (existingUser.isPresent()) {
                
                User admin = existingUser.get();
                admin.setPassword(passwordEncoder.encode(request.getPassword()));
                admin.setRole("ADMIN");
                admin.setActive(true);
                if (request.getName() != null && !request.getName().trim().isEmpty()) {
                    admin.setName(request.getName().trim());
                }
                
                userRepository.save(admin);
                
                return ResponseEntity.ok("Admin account password updated successfully. Email: " + admin.getEmail());
            }
            
            User admin = new User();
            admin.setName(request.getName() != null ? request.getName() : "Admin User");
            admin.setEmail(request.getEmail().trim().toLowerCase());
            admin.setPassword(passwordEncoder.encode(request.getPassword()));
            admin.setRole("ADMIN");
            admin.setActive(true);
            admin.setCreatedAt(LocalDateTime.now());
            
            userRepository.save(admin);
            
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body("Admin account created successfully. Email: " + admin.getEmail());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error creating admin: " + e.getMessage());
        }
    }
    
    public static class AdminRequest {
        private String email;
        private String password;
        private String name;
        
        public String getEmail() {
            return email;
        }
        
        public void setEmail(String email) {
            this.email = email;
        }
        
        public String getPassword() {
            return password;
        }
        
        public void setPassword(String password) {
            this.password = password;
        }
        
        public String getName() {
            return name;
        }
        
        public void setName(String name) {
            this.name = name;
        }
    }
}
