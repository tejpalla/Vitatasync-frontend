import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Home, 
  Users, 
  Heart, 
  Activity, 
  UserCircle, 
  Settings,
  LogOut,
  Droplet,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { format, isValid, parseISO } from 'date-fns';

const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // role-specific nav items constructed below

  const adminItems = [
    { to: '/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/requests', icon: Heart, label: 'Blood Requests' },
    { to: '/donors', icon: Users, label: 'Donors' },
    { to: '/responses', icon: Activity, label: 'Responses' },
    { to: '/matching', icon: Droplet, label: 'Matching' },
    { to: '/users', icon: UserCircle, label: 'Manage Users' },
    { to: '/analytics', icon: AlertTriangle, label: 'Analytics' },
    { to: '/profile', icon: Settings, label: 'Profile' }
  ];

  const donorItems = [
    { to: '/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/matching', icon: Droplet, label: 'Matching' },
    { to: '/responses', icon: Activity, label: 'Responses' },
    { to: '/profile', icon: Settings, label: 'Profile' }
  ];

  const patientItems = [
    { to: '/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/requests', icon: Heart, label: 'My Requests' },
    { to: '/profile', icon: Settings, label: 'Profile' }
  ];

  const navItemsByRole = {
    ADMIN: adminItems,
    DONOR: donorItems,
    PATIENT: patientItems
  } as Record<string, { to: string; icon: any; label: string }[]>;

  const navItemsFinal: { to: string; icon: any; label: string }[] = user ? (navItemsByRole[user.role] || patientItems) : [
    { to: '/login', icon: Home, label: 'Login' }
  ];

  return (
    <div className="bg-white shadow-lg w-64 min-h-screen flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
            <Heart className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-800">VitaSync</span>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItemsFinal.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors duration-150 ${
                    isActive
                      ? 'bg-red-50 text-red-600 border-r-2 border-red-600'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
            <UserCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="font-medium text-gray-800">{user?.name}</p>
            <p className="text-sm text-gray-500">{user?.role}</p>
            {user?.city && <p className="text-xs text-gray-400">{user.city}</p>}
            {typeof user?.isAvailable !== 'undefined' && (
              <p className={`text-xs ${user?.isAvailable ? 'text-green-600' : 'text-gray-500'}`}>
                {user?.isAvailable ? 'Available to donate' : 'Not available'}
              </p>
            )}
            {user?.lastDonationDate && (() => {
              try {
                const d = parseISO(user.lastDonationDate!);
                return isValid(d) ? <p className="text-xs text-gray-400">Last donation: {format(d, 'MMM yyyy')}</p> : null;
              } catch { return null; }
            })()}
            {user?.preferredHospitalName && (
              <p className="text-xs text-gray-400">Prefers: {user.preferredHospitalName}</p>
            )}
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 w-full px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;