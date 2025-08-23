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
    const token = localStorage.getItem('authToken');
    const savedUser = safeJSONParse<User>(localStorage.getItem('user'));

    if (token && savedUser) {
      setUser(savedUser);
    } else {
      localStorage.removeItem('user'); // cleanup bad JSON
    }

    setIsLoading(false);
  }, []);

  const login = async (credentials: AuthRequest) => {
    try {
      console.log('Attempting login with:', { email: credentials.email });
      const response = await authAPI.login(credentials);
      console.log('Login response:', response);
      localStorage.setItem('authToken', response.token);
      localStorage.setItem('user', JSON.stringify(response.user || null));
      setUser(response.user);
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
      localStorage.setItem('user', JSON.stringify(response.user || null));
      setUser(response.user);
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