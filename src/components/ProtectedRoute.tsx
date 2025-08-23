import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  roles?: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, roles }) => {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-600"></div>
      </div>
    );
  }

  // if (!isAuthenticated) {
  //   console.log("ProtectedRoute: not authenticated, redirecting...");
  //   return <Navigate to="/login" replace />;
  // }

  if (!user) {
    console.log("ProtectedRoute: no user, redirecting...");
    return <Navigate to="/login" replace />;
  }

  // if (roles && !roles.includes(user.role)) {
  //   return <Navigate to="/dashboard" replace />;
  // }
  if (roles && user && !roles.includes(user.role)) {
    console.log("ProtectedRoute: user role does not match required role, redirecting...");
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;