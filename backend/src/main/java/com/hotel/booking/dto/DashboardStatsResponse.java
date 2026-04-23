package com.hotel.booking.dto;

public class DashboardStatsResponse {
    
    private Long totalRooms;
    private Long availableRooms;
    private Long bookedRooms;
    private Long totalBookings;
    private Long confirmedBookings;
    private Long cancelledBookings;
    private Double totalRevenue;
    
    public DashboardStatsResponse() {
    }
    
    public DashboardStatsResponse(Long totalRooms, Long availableRooms, Long bookedRooms, 
                                  Long totalBookings, Long confirmedBookings, Long cancelledBookings, 
                                  Double totalRevenue) {
        this.totalRooms = totalRooms;
        this.availableRooms = availableRooms;
        this.bookedRooms = bookedRooms;
        this.totalBookings = totalBookings;
        this.confirmedBookings = confirmedBookings;
        this.cancelledBookings = cancelledBookings;
        this.totalRevenue = totalRevenue;
    }
    
    public Long getTotalRooms() {
        return totalRooms;
    }
    
    public void setTotalRooms(Long totalRooms) {
        this.totalRooms = totalRooms;
    }
    
    public Long getAvailableRooms() {
        return availableRooms;
    }
    
    public void setAvailableRooms(Long availableRooms) {
        this.availableRooms = availableRooms;
    }
    
    public Long getBookedRooms() {
        return bookedRooms;
    }
    
    public void setBookedRooms(Long bookedRooms) {
        this.bookedRooms = bookedRooms;
    }
    
    public Long getTotalBookings() {
        return totalBookings;
    }
    
    public void setTotalBookings(Long totalBookings) {
        this.totalBookings = totalBookings;
    }
    
    public Long getConfirmedBookings() {
        return confirmedBookings;
    }
    
    public void setConfirmedBookings(Long confirmedBookings) {
        this.confirmedBookings = confirmedBookings;
    }
    
    public Long getCancelledBookings() {
        return cancelledBookings;
    }
    
    public void setCancelledBookings(Long cancelledBookings) {
        this.cancelledBookings = cancelledBookings;
    }
    
    public Double getTotalRevenue() {
        return totalRevenue;
    }
    
    public void setTotalRevenue(Double totalRevenue) {
        this.totalRevenue = totalRevenue;
    }
}
