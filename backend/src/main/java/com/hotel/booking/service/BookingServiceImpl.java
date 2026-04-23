package com.hotel.booking.service;

import com.hotel.booking.dto.AvailabilityRequest;
import com.hotel.booking.dto.BookingRequest;
import com.hotel.booking.dto.BookingResponse;
import com.hotel.booking.model.Booking;
import com.hotel.booking.model.Payment;
import com.hotel.booking.model.Room;
import com.hotel.booking.model.User;
import com.hotel.booking.repository.BookingRepository;
import com.hotel.booking.repository.PaymentRepository;
import com.hotel.booking.repository.RoomRepository;
import com.hotel.booking.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class BookingServiceImpl implements BookingService {
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private RoomRepository roomRepository;
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private AvailabilityService availabilityService;
    
    @Override
    @Transactional
    public BookingResponse createBooking(BookingRequest request, String customerEmail) {
        if (request.getRoomId() == null) {
            throw new IllegalArgumentException("Room ID is required");
        }
        if (request.getCheckInDate() == null) {
            throw new IllegalArgumentException("Check-in date is required");
        }
        if (request.getCheckOutDate() == null) {
            throw new IllegalArgumentException("Check-out date is required");
        }
        
        LocalDate checkIn = request.getCheckInDate();
        LocalDate checkOut = request.getCheckOutDate();
        LocalDate today = LocalDate.now();
        
        if (checkIn.isBefore(today)) {
            throw new IllegalArgumentException("Check-in date cannot be in the past");
        }
        if (checkOut.isBefore(checkIn) || checkOut.isEqual(checkIn)) {
            throw new IllegalArgumentException("Check-out date must be after check-in date");
        }
        
        User customer = userRepository.findByEmail(customerEmail)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        
        Room room = roomRepository.findById(request.getRoomId())
                .orElseThrow(() -> new RuntimeException("Room not found"));
        
        if (!room.isActive()) {
            throw new RuntimeException("Room is not available");
        }
        
        AvailabilityRequest availabilityRequest = new AvailabilityRequest();
        availabilityRequest.setCheckInDate(checkIn);
        availabilityRequest.setCheckOutDate(checkOut);
        availabilityRequest.setRoomType(null);
        
        List<com.hotel.booking.dto.AvailableRoomResponse> availableRooms = 
                availabilityService.searchAvailableRooms(availabilityRequest);
        
        boolean roomAvailable = availableRooms.stream()
                .anyMatch(ar -> ar.getRoomId().equals(room.getId()));
        
        if (!roomAvailable) {
            throw new RuntimeException("Room is not available for the selected dates");
        }
        
        long numberOfDays = ChronoUnit.DAYS.between(checkIn, checkOut);
        
        Double totalAmount = numberOfDays * room.getPricePerNight();
        
        String bookingCode = generateUniqueBookingCode();
        
        Booking booking = new Booking();
        booking.setBookingCode(bookingCode);
        booking.setCheckInDate(checkIn);
        booking.setCheckOutDate(checkOut);
        booking.setTotalAmount(totalAmount);
        booking.setStatus("CONFIRMED");
        booking.setUser(customer);
        booking.setRoom(room);
        
        room.setStatus("BOOKED");
        roomRepository.save(room);
        
        booking = bookingRepository.save(booking);
        
        return convertToResponse(booking);
    }
    
    @Override
    public List<BookingResponse> getBookingsByCustomer(String customerEmail) {
        User customer = userRepository.findByEmail(customerEmail)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        
        List<Booking> bookings = bookingRepository.findByUserId(customer.getId());
        
        return bookings.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Override
    public List<BookingResponse> getAllBookings() {
        List<Booking> bookings = bookingRepository.findAll();
        
        return bookings.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    @Override
    @Transactional
    public BookingResponse cancelBooking(String bookingCode, String userEmail) {
        Booking booking = bookingRepository.findByBookingCode(bookingCode)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        if ("CANCELLED".equals(booking.getStatus())) {
            throw new RuntimeException("Booking is already cancelled");
        }
        
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (!user.getRole().equals("ADMIN") && !booking.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You are not authorized to cancel this booking");
        }
        
        booking.setStatus("CANCELLED");
        booking = bookingRepository.save(booking);
        
        Room room = booking.getRoom();
        room.setStatus("AVAILABLE");
        roomRepository.save(room);
        
        return convertToResponse(booking);
    }
    
    private String generateUniqueBookingCode() {
        String bookingCode;
        do {
            bookingCode = "BK" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        } while (bookingRepository.findByBookingCode(bookingCode).isPresent());
        
        return bookingCode;
    }
    
    private BookingResponse convertToResponse(Booking booking) {
        BookingResponse response = new BookingResponse();
        response.setBookingCode(booking.getBookingCode());
        response.setRoomNumber(booking.getRoom().getRoomNumber());
        response.setRoomType(booking.getRoom().getRoomType());
        response.setCheckInDate(booking.getCheckInDate().toString());
        response.setCheckOutDate(booking.getCheckOutDate().toString());
        response.setTotalAmount(booking.getTotalAmount());
        response.setStatus(booking.getStatus());
        response.setCustomerName(booking.getUser().getName());
        
        Optional<Payment> paymentOpt = paymentRepository.findByBookingCode(booking.getBookingCode());
        boolean hasSuccessfulPayment = paymentOpt.isPresent() && 
                                      "SUCCESS".equals(paymentOpt.get().getStatus());
        response.setHasSuccessfulPayment(hasSuccessfulPayment);
        
        return response;
    }
}
