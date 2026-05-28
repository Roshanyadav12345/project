import { Navigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import LoadingSpinner from './LoadingSpinner';

export default function RoleBasedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const userRole = user?.role?.toUpperCase();
  const roles = Array.isArray(allowedRoles)
    ? allowedRoles.map(r => r.toUpperCase())
    : [allowedRoles.toUpperCase()];

  if (!roles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}
