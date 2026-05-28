import { Routes, Route } from 'react-router-dom';

// Public Pages
import HomePage from '../pages/public/HomePage';
import PropertyListingPage from '../pages/public/PropertyListingPage';
import PropertyDetailPage from '../pages/public/PropertyDetailPage';
import AboutPage from '../pages/public/AboutPage';
import ContactPage from '../pages/public/ContactPage';
import UnauthorizedPage from '../pages/public/UnauthorizedPage';
import NotFoundPage from '../pages/public/NotFoundPage';

// Auth Pages
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ForgotPasswordPage from '../pages/auth/ForgotPasswordPage';
import ResetPasswordPage from '../pages/auth/ResetPasswordPage';

// Tenant Pages
import TenantDashboard from '../pages/tenant/TenantDashboard';
import TenantProfile from '../pages/tenant/TenantProfile';
import TenantBookings from '../pages/tenant/TenantBookings';
import TenantPayments from '../pages/tenant/TenantPayments';
import TenantComplaints from '../pages/tenant/TenantComplaints';

// Owner Pages
import OwnerDashboard from '../pages/owner/OwnerDashboard';
import OwnerProfile from '../pages/owner/OwnerProfile';
import OwnerProperties from '../pages/owner/OwnerProperties';
import OwnerAddProperty from '../pages/owner/OwnerAddProperty';
import OwnerEditProperty from '../pages/owner/OwnerEditProperty';
import OwnerBookingRequests from '../pages/owner/OwnerBookingRequests';
import OwnerPaymentHistory from '../pages/owner/OwnerPaymentHistory';
import OwnerComplaints from '../pages/owner/OwnerComplaints';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminUsers from '../pages/admin/AdminUsers';
import AdminProperties from '../pages/admin/AdminProperties';
import AdminBookings from '../pages/admin/AdminBookings';
import AdminComplaints from '../pages/admin/AdminComplaints';
import AdminPayments from '../pages/admin/AdminPayments';
import AdminVerification from '../pages/admin/AdminVerification';
import AdminInspectorAssign from '../pages/admin/AdminInspectorAssign';

// Guards
import ProtectedRoute from '../components/common/ProtectedRoute';
import RoleBasedRoute from '../components/common/RoleBasedRoute';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<HomePage />} />
      <Route path="/properties" element={<PropertyListingPage />} />
      <Route path="/properties/:id" element={<PropertyDetailPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/* Authentication */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Tenant Routes */}
      <Route
        path="/tenant/dashboard"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="TENANT">
              <TenantDashboard />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tenant/bookings"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="TENANT">
              <TenantBookings />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tenant/payments"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="TENANT">
              <TenantPayments />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tenant/complaints"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="TENANT">
              <TenantComplaints />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/tenant/profile"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="TENANT">
              <TenantProfile />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />

      {/* Owner Routes */}
      <Route
        path="/owner/dashboard"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="OWNER">
              <OwnerDashboard />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/properties"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="OWNER">
              <OwnerProperties />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/add-property"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="OWNER">
              <OwnerAddProperty />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/edit-property/:id"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="OWNER">
              <OwnerEditProperty />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/bookings"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="OWNER">
              <OwnerBookingRequests />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/payments"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="OWNER">
              <OwnerPaymentHistory />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/complaints"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="OWNER">
              <OwnerComplaints />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/profile"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="OWNER">
              <OwnerProfile />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="ADMIN">
              <AdminDashboard />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="ADMIN">
              <AdminUsers />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/properties"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="ADMIN">
              <AdminProperties />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/bookings"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="ADMIN">
              <AdminBookings />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/complaints"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="ADMIN">
              <AdminComplaints />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/payments"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="ADMIN">
              <AdminPayments />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/verification"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="ADMIN">
              <AdminVerification />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/inspectors"
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRoles="ADMIN">
              <AdminInspectorAssign />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      />

      {/* Fallback 404 */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
