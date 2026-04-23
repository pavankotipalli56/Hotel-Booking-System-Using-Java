package com.hotel.booking.util;

import com.hotel.booking.model.User;
import com.hotel.booking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;

public class AdminAccountCreator implements CommandLineRunner {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) throws Exception {
        
        if (!userRepository.findByEmail("admin@hotel.com").isPresent()) {
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@hotel.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("ADMIN");
            admin.setActive(true);
            admin.setCreatedAt(LocalDateTime.now());
            
            userRepository.save(admin);
            System.out.println("Admin account created successfully!");
            System.out.println("Email: admin@hotel.com");
            System.out.println("Password: admin123");
        } else {
            System.out.println("Admin account already exists.");
        }
    }
}
