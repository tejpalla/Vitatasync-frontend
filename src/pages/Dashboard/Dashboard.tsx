import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import PatientDashboard from './PatientDashboard';
import DonorDashboard from './DonorDashboard';
import AdminDashboard from './AdminDashboard';

const Dashboard: React.FC = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div className="p-6">Loading...</div>;

  if (!user) return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Not signed in</h2>
      <p>Please login to view your dashboard.</p>
    </div>
  );

  // Role-based routing
  switch (user.role) {
    case 'PATIENT':
      return <PatientDashboard />;
    case 'DONOR':
      return <DonorDashboard />;
    case 'ADMIN':
      return <AdminDashboard />;
    default:
      return <div className="p-6">Unknown role</div>;
  }
};

export default Dashboard;