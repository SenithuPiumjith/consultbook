import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import Home from '../pages/Home.jsx';
import NotFound from '../pages/NotFound.jsx';
import Unauthorized from '../pages/Unauthorized.jsx';
import LoginPage from '../pages/auth/LoginPage.jsx';
import RegisterPage from '../pages/auth/RegisterPage.jsx';
import StudentDashboard from '../pages/student/StudentDashboard.jsx';
import LecturerDirectory from '../pages/student/LecturerDirectory.jsx';
import LecturerProfilePage from '../pages/student/LecturerProfilePage.jsx';
import BookingFormPage from '../pages/student/BookingFormPage.jsx';
import BookingHistoryPage from '../pages/student/BookingHistoryPage.jsx';
import LecturerDashboard from '../pages/lecturer/LecturerDashboard.jsx';
import AvailabilityManagement from '../pages/lecturer/AvailabilityManagement.jsx';
import BookingRequests from '../pages/lecturer/BookingRequests.jsx';
import AdminDashboard from '../pages/admin/AdminDashboard.jsx';
import BookingOverview from '../pages/admin/BookingOverview.jsx';

function UserManagementPlaceholder() {
  return (
    <div className="cb-card p-4">
      <h1 className="h4 fw-bold mb-2">User Management</h1>
      <p className="text-muted small mb-0">
        Placeholder route. Assigned to Member 01 (scheduled for Day 05 in{' '}
        <code>pages/admin/UserManagement.jsx</code>).
      </p>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Student routes */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/lecturers" element={<LecturerDirectory />} />
        <Route path="/lecturers/:id" element={<LecturerProfilePage />} />
        <Route path="/book/:slotId" element={<BookingFormPage />} />
        <Route path="/student/bookings" element={<BookingHistoryPage />} />

        {/* Lecturer routes */}
        <Route path="/lecturer" element={<LecturerDashboard />} />
        <Route path="/lecturer/availability" element={<AvailabilityManagement />} />
        <Route path="/lecturer/requests" element={<BookingRequests />} />

        {/* Admin routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<UserManagementPlaceholder />} />
        <Route path="/admin/bookings" element={<BookingOverview />} />

        {/* Utility routes */}
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
