// Consolidated API types for frontend (merged to avoid duplicate declarations)
// Keep both legacy names and new names as aliases where appropriate.

export type BloodType =
  | 'A_POSITIVE' | 'A_NEGATIVE' | 'B_POSITIVE' | 'B_NEGATIVE'
  | 'AB_POSITIVE' | 'AB_NEGATIVE' | 'O_POSITIVE' | 'O_NEGATIVE';

export type UserRole = 'DONOR' | 'PATIENT' | 'RECIPIENT' | 'ADMIN' | 'DOCTOR';

export interface User {
  id: number;
  name: string;
  email?: string | null;
  phone?: string | null;
  bloodType?: BloodType | string | null;
  role: UserRole;
  city?: string | null;
  address?: string | null;
  longitude?: number | null;
  latitude?: number | null;
  isAvailable?: boolean;
  lastDonationDate?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  autoScheduleEnabled?: boolean;
  transfusionFrequencyDays?: number | null;
  nextTransfusionDate?: string | null;
  preferredHospitalName?: string | null;
  preferredHospitalAddress?: string | null;
}

// keep UserResponse as an alias for code that imports it
export type UserResponse = User;

export interface TransfusionRequestDto {
  // support both shapes seen in frontend/backends
  id?: number;
  patientId?: number;
  patientName?: string;
  // backend sometimes uses string enums; accept both
  bloodType?: BloodType | string;
  // units could be named unitsRequired or requiredUnits in different places
  unitsRequired?: number;
  requiredUnits?: number;
  urgency?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status?: 'PENDING' | 'IN_PROGRESS' | 'FULFILLED' | 'CANCELLED' | 'OPEN' | 'CLOSED' | 'CANCELLED';
  createdAt?: string;
  requiredBy?: string;
  hospitalName?: string;
  hospital?: string;
  hospitalAddress?: string;
  city?: string;
  contactNumber?: string;
  medicalReason?: string;
  notes?: string;
  responseCount?: number;
  matchingDonorsCount?: number;
}

export interface DonorMatchDto {
  donorId?: number; // some payloads use id
  id?: number;
  name: string;
  bloodType: BloodType | string;
  city?: string;
  isAvailable?: boolean;
  lastDonationDate?: string;
  phone?: string;
  compatibilityScore?: number;
  distance?: number;
  matchScore?: number;
}

export type DonationStatus = 'PENDING' | 'INTERESTED' | 'CONFIRMED' | 'DECLINED' | 'ACCEPTED' | 'COMPLETED';

export interface DonationResponseDto {
  id?: number;
  donorId: number;
  requestId: number;
  status: DonationStatus;
  donorNotes?: string;
  notes?: string;
  responseDate?: string;
  scheduledDate?: string;
  donationDate?: string;
  createdAt?: string;
}

export interface DashboardStatsDto {
  totalDonors: number;
  activeDonors: number;
  totalRequests: number;
  urgentRequests: number;
  successfulMatches: number;
  successRate: number;
  // optional legacy fields
  activeResponses?: number;
  totalDonationsThisMonth?: number;
  criticalBloodTypes?: string[];
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
  bloodType?: BloodType | string;
  role?: UserRole;
  city?: string;
  address?: string;
}

export interface AuthRequest {
  email: string;
  password: string;
}

// AuthResponse may be returned in slightly different shapes; keep flexible
export interface AuthResponse {
  token?: string;
  user?: User;
  email?: string;
  role?: string;
  message?: string;
}

export interface UpdateUserRequest {
  name?: string;
  phone?: string;
  address?: string;
  city?: string;
  isAvailable?: boolean;
}

// fix re-export for isolatedModules
export type LegacyAuthResponse = AuthResponse;