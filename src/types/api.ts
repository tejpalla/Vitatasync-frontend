export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  bloodType: string;
  role: 'DONOR' | 'PATIENT' | 'ADMIN';
  city: string;
  isAvailable: boolean;
  lastDonationDate?: string;
}

export interface TransfusionRequestDto {
  id: number;
  patientId: number;
  bloodType: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'FULFILLED' | 'CANCELLED';
  urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  createdAt: string;
  requiredUnits: number;
  hospital: string;
  city: string;
  notes?: string;
}

export interface DonorMatchDto {
  id: number;
  name: string;
  bloodType: string;
  city: string;
  isAvailable: boolean;
  lastDonationDate?: string;
  phone: string;
  compatibilityScore: number;
}

export interface DonationResponseDto {
  id: number;
  donorId: number;
  requestId: number;
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED' | 'COMPLETED';
  responseDate: string;
  scheduledDate?: string;
  notes?: string;
}

export interface DashboardStatsDto {
  totalDonors: number;
  totalRequests: number;
  urgentRequests: number;
  activeResponses: number;
  totalDonationsThisMonth: number;
  criticalBloodTypes: string[];
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phone: string;
  bloodType: string;
  role: 'DONOR' | 'PATIENT';
  city: string;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  role: string;
  message: string;
  user: User;
}