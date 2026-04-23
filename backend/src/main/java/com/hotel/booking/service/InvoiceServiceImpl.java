package com.hotel.booking.service;

import com.hotel.booking.model.Booking;
import com.hotel.booking.model.Payment;
import com.hotel.booking.model.Room;
import com.hotel.booking.model.User;
import com.hotel.booking.repository.BookingRepository;
import com.hotel.booking.repository.PaymentRepository;
import com.hotel.booking.repository.UserRepository;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Optional;

@Service
public class InvoiceServiceImpl implements InvoiceService {
    
    @Autowired
    private BookingRepository bookingRepository;
    
    @Autowired
    private PaymentRepository paymentRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    private static final String HOTEL_NAME = "Grand Hotel";
    private static final String HOTEL_ADDRESS = "123 Hotel Street, City, State 12345";
    private static final String HOTEL_PHONE = "+1 (555) 123-4567";
    private static final String HOTEL_EMAIL = "info@grandhotel.com";
    
    @Override
    public byte[] generateInvoice(String bookingCode, String userEmail) {
        Booking booking = bookingRepository.findByBookingCode(bookingCode)
                .orElseThrow(() -> new RuntimeException("Booking not found with code: " + bookingCode));
        
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (!user.getRole().equals("ADMIN") && !booking.getUser().getId().equals(user.getId())) {
            throw new RuntimeException("You are not authorized to download this invoice");
        }
        
        if (!"CONFIRMED".equals(booking.getStatus())) {
            throw new RuntimeException("Invoice can only be generated for confirmed bookings");
        }
        
        Optional<Payment> paymentOpt = paymentRepository.findByBookingCode(bookingCode);
        if (!paymentOpt.isPresent()) {
            throw new RuntimeException("No payment found for this booking");
        }
        
        Payment payment = paymentOpt.get();
        
        if (!"SUCCESS".equals(payment.getStatus())) {
            throw new RuntimeException("Invoice can only be generated for successful payments");
        }
        
        User customer = booking.getUser();
        Room room = booking.getRoom();
        
        long nights = java.time.temporal.ChronoUnit.DAYS.between(booking.getCheckInDate(), booking.getCheckOutDate());
        
        return generatePDF(booking, customer, room, payment, nights);
    }
    
    private byte[] generatePDF(Booking booking, User customer, Room room, Payment payment, long nights) {
        try {
            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            Document document = new Document(PageSize.A4);
            PdfWriter.getInstance(document, baos);
            
            document.open();
            
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 24);
            Font headerFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14);
            Font normalFont = FontFactory.getFont(FontFactory.HELVETICA, 12);
            Font smallFont = FontFactory.getFont(FontFactory.HELVETICA, 10);
            
            Paragraph hotelName = new Paragraph(HOTEL_NAME, titleFont);
            hotelName.setAlignment(Element.ALIGN_CENTER);
            document.add(hotelName);
            
            Paragraph hotelAddress = new Paragraph(HOTEL_ADDRESS, normalFont);
            hotelAddress.setAlignment(Element.ALIGN_CENTER);
            document.add(hotelAddress);
            
            Paragraph hotelContact = new Paragraph("Phone: " + HOTEL_PHONE + " | Email: " + HOTEL_EMAIL, smallFont);
            hotelContact.setAlignment(Element.ALIGN_CENTER);
            document.add(hotelContact);
            
            document.add(new Paragraph(" "));
            
            Paragraph invoiceTitle = new Paragraph("INVOICE", headerFont);
            invoiceTitle.setAlignment(Element.ALIGN_CENTER);
            document.add(invoiceTitle);
            
            document.add(new Paragraph(" "));
            
            Paragraph invoiceNumber = new Paragraph("Invoice #: " + booking.getBookingCode(), normalFont);
            invoiceNumber.setAlignment(Element.ALIGN_RIGHT);
            document.add(invoiceNumber);
            
            String invoiceDate = LocalDate.now().format(DateTimeFormatter.ofPattern("dd-MM-yyyy"));
            Paragraph invoiceDatePara = new Paragraph("Date: " + invoiceDate, normalFont);
            invoiceDatePara.setAlignment(Element.ALIGN_RIGHT);
            document.add(invoiceDatePara);
            
            document.add(new Paragraph(" "));
            
            Paragraph customerHeader = new Paragraph("Bill To:", headerFont);
            document.add(customerHeader);
            
            Paragraph customerName = new Paragraph(customer.getName(), normalFont);
            document.add(customerName);
            
            Paragraph customerEmail = new Paragraph(customer.getEmail(), normalFont);
            document.add(customerEmail);
            
            document.add(new Paragraph(" "));
            
            Paragraph bookingHeader = new Paragraph("Booking Details:", headerFont);
            document.add(bookingHeader);
            
            document.add(new Paragraph("Room Number: " + room.getRoomNumber(), normalFont));
            document.add(new Paragraph("Room Type: " + room.getRoomType(), normalFont));
            document.add(new Paragraph("Check-in Date: " + booking.getCheckInDate().format(DateTimeFormatter.ofPattern("dd-MM-yyyy")), normalFont));
            document.add(new Paragraph("Check-out Date: " + booking.getCheckOutDate().format(DateTimeFormatter.ofPattern("dd-MM-yyyy")), normalFont));
            document.add(new Paragraph("Number of Nights: " + nights, normalFont));
            
            document.add(new Paragraph(" "));
            
            Paragraph paymentHeader = new Paragraph("Payment Summary:", headerFont);
            document.add(paymentHeader);
            
            document.add(new Paragraph("Price per Night: ₹" + String.format("%.2f", room.getPricePerNight()), normalFont));
            document.add(new Paragraph("Number of Nights: " + nights, normalFont));
            document.add(new Paragraph("Subtotal: ₹" + String.format("%.2f", room.getPricePerNight() * nights), normalFont));
            
            document.add(new Paragraph(" "));
            
            Paragraph totalLabel = new Paragraph("Total Amount: ₹" + String.format("%.2f", booking.getTotalAmount()), headerFont);
            totalLabel.setAlignment(Element.ALIGN_RIGHT);
            document.add(totalLabel);
            
            document.add(new Paragraph(" "));
            
            Paragraph paymentRef = new Paragraph("Payment Reference: " + payment.getPaymentRef(), normalFont);
            paymentRef.setAlignment(Element.ALIGN_RIGHT);
            document.add(paymentRef);
            
            document.add(new Paragraph(" "));
            document.add(new Paragraph(" "));
            
            Paragraph footer = new Paragraph("Thank you for choosing " + HOTEL_NAME + "!", normalFont);
            footer.setAlignment(Element.ALIGN_CENTER);
            document.add(footer);
            
            document.close();
            
            return baos.toByteArray();
            
        } catch (Exception e) {
            throw new RuntimeException("Error generating PDF invoice: " + e.getMessage(), e);
        }
    }
}
