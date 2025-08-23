import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User, AuthRequest, RegisterRequest } from '../types/api';
import { authAPI } from '../services/api';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: AuthRequest) => Promise<void>;
  register: (userData: RegisterRequest) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

function safeJSONParse<T>(str: string | null): T | null {
  if (!str) return null;
  try {
    return JSON.parse(str) as T;
  } catch {
    console.warn("Invalid JSON in localStorage:", str);
    return null;
  }
}

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem('authToken');
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        // Try to get latest user profile from server
        const profile = await authAPI.getProfile();
        if (profile && profile.user) {
          localStorage.setItem('user', JSON.stringify(profile.user));
          localStorage.setItem('authToken', profile.token);
          setUser(profile.user);
        } else {
          // If server didn't return user, fall back to saved user if valid
          const savedUser = safeJSONParse<User>(localStorage.getItem('user'));
          if (savedUser) setUser(savedUser);
        }
      } catch (err) {
        // token invalid or server unreachable - clear stored auth
        console.warn('Failed to hydrate user from token, clearing auth:', err);
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    init();
  }, []);

  const login = async (credentials: AuthRequest) => {
    try {
      console.log('Attempting login with:', { email: credentials.email });
      const response = await authAPI.login(credentials);
      console.log('Login response:', response);
      localStorage.setItem('authToken', response.token);

      // Prefer server-provided user object; if missing, fetch profile
      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user));
        setUser(response.user);
      } else {
        try {
          const profile = await authAPI.getProfile();
          if (profile && profile.user) {
            localStorage.setItem('user', JSON.stringify(profile.user));
            setUser(profile.user);
          } else {
            // Minimal fallback user so UI can still work
            const userObj: User = {
              id: -1,
              name: response.email.split('@')[0],
              email: response.email,
              phone: '',
              bloodType: null,
              role: (response.role as unknown) as User['role'],
              city: null,
              address: null,
              longitude: null,
              latitude: null,
              isAvailable: true,
            } as unknown as User;
            localStorage.setItem('user', JSON.stringify(userObj));
            setUser(userObj);
          }
        } catch (err) {
          console.warn('Failed to fetch profile after login, using minimal user', err);
        }
      }

    } catch (error) {
      console.error('Login error:', error);
      throw new Error('Login failed');
    }
  };

  const register = async (userData: RegisterRequest) => {
    try {
      console.log('Attempting registration with:', { ...userData, password: '[HIDDEN]' });
      const response = await authAPI.register(userData);
      console.log('Registration response:', response);
      localStorage.setItem('authToken', response.token);
      if (response.user) {
        localStorage.setItem('user', JSON.stringify(response.user));
        setUser(response.user);
      } else {
        // attempt to hydrate profile
        try {
          const profile = await authAPI.getProfile();
          if (profile && profile.user) {
            localStorage.setItem('user', JSON.stringify(profile.user));
            setUser(profile.user);
          }
        } catch (err) {
          console.warn('Registration succeeded but failed to fetch profile', err);
        }
      }
    } catch (error) {
      console.error('Registration error:', error);
      throw new Error('Registration failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};