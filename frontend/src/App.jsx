import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import AuthLayout from './layouts/AuthLayout'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminLayout from './layouts/AdminLayout'
import UserLayout from './layouts/UserLayout'
import AdminDashboard from './pages/AdminDashboard'
import UserDashboard from './pages/UserDashboard'
import Dashboard from './pages/Dashboard'
import Rooms from './pages/Rooms'
import AddRoom from './pages/AddRoom'
import EditRoom from './pages/EditRoom'
import AvailableRooms from './pages/AvailableRooms'
import SearchRooms from './pages/SearchRooms'
import SearchResults from './pages/SearchResults'
import BookRoom from './pages/BookRoom'
import MyBookings from './pages/MyBookings'
import AllBookings from './pages/AllBookings'
import Payment from './pages/Payment'
import PaymentStatus from './pages/PaymentStatus'
import RefundStatus from './pages/RefundStatus'
import Profile from './pages/Profile'
import Bookings from './pages/Bookings'
import Payments from './pages/Payments'
import AdminCoupons from './pages/AdminCoupons'
import ApplyCoupon from './pages/ApplyCoupon'

function App() {
  return (
    <Routes>
      <Route path="/" element={<AuthLayout />}>
        <Route index element={<Navigate to="/login" replace />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
      
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="rooms" element={<Rooms />} />
        <Route path="rooms/add" element={<AddRoom />} />
        <Route path="rooms/edit/:id" element={<EditRoom />} />
        <Route path="bookings" element={<AllBookings />} />
        <Route path="payments" element={<Payments />} />
        <Route path="coupons" element={<AdminCoupons />} />
      </Route>
      
      <Route path="/user" element={<UserLayout />}>
        <Route path="dashboard" element={<UserDashboard />} />
        <Route path="rooms" element={<AvailableRooms />} />
        <Route path="search" element={<SearchRooms />} />
        <Route path="search/results" element={<SearchResults />} />
        <Route path="book-room" element={<BookRoom />} />
        <Route path="bookings" element={<MyBookings />} />
        <Route path="payment" element={<Payment />} />
        <Route path="payment/status" element={<PaymentStatus />} />
        <Route path="refund/status" element={<RefundStatus />} />
        <Route path="profile" element={<Profile />} />
        <Route path="apply-coupon" element={<ApplyCoupon />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
