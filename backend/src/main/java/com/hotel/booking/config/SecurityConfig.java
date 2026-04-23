package com.hotel.booking.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
@EnableWebSecurity
public class SecurityConfig {
    
    @Autowired
    private UserDetailsServiceImpl userDetailsService;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/register", "/api/auth/login", "/api/admin/create-admin").permitAll()
                .requestMatchers("/api/rooms/add", "/api/rooms/update/**", "/api/rooms/delete/**").hasAuthority("ROLE_ADMIN")
                .requestMatchers("/api/rooms/available").hasAnyAuthority("ROLE_ADMIN", "ROLE_CUSTOMER")
                .requestMatchers("/api/rooms/all").hasAuthority("ROLE_ADMIN")
                .requestMatchers("/api/availability/search").hasAnyAuthority("ROLE_ADMIN", "ROLE_CUSTOMER")
                .requestMatchers("/api/bookings/create", "/api/bookings/my-bookings").hasAuthority("ROLE_CUSTOMER")
                .requestMatchers("/api/bookings/all").hasAuthority("ROLE_ADMIN")
                .requestMatchers("/api/bookings/cancel/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_CUSTOMER")
                .requestMatchers("/api/payments/pay").hasAuthority("ROLE_CUSTOMER")
                .requestMatchers("/api/payments/all").hasAuthority("ROLE_ADMIN")
                .requestMatchers("/api/refund/cancel/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_CUSTOMER")
                .requestMatchers("/api/invoice/download/**").hasAnyAuthority("ROLE_ADMIN", "ROLE_CUSTOMER")
                .requestMatchers("/api/profile/**").hasAuthority("ROLE_CUSTOMER")
                .requestMatchers("/api/admin/dashboard/**").hasAuthority("ROLE_ADMIN")
                .requestMatchers("/api/coupons/create", "/api/coupons/all", "/api/coupons/update/**", "/api/coupons/delete/**").hasAuthority("ROLE_ADMIN")
                .requestMatchers("/api/coupons/active").hasAnyAuthority("ROLE_ADMIN", "ROLE_CUSTOMER")
                .requestMatchers("/api/coupons/apply", "/api/coupons/{id}").hasAnyAuthority("ROLE_ADMIN", "ROLE_CUSTOMER")
                .anyRequest().authenticated()
            )
            .httpBasic(httpBasic -> {})
            .userDetailsService(userDetailsService);
        
        return http.build();
    }
    
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
