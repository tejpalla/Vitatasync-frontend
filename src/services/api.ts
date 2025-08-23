import axios from 'axios';
import type {
  AuthRequest,
  AuthResponse,
  RegisterRequest,
  User,
  TransfusionRequestDto,
  DonorMatchDto,
  DonationResponseDto,
  DashboardStatsDto
} from '../types/api';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  console.log('API Request:', config.method?.toUpperCase(), config.url, config.data);
  return config;
});

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API Error:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
      url: error.config?.url
    });
    return Promise.reject(error);
  }
);
// Auth API
export const authAPI = {
  register: (data: RegisterRequest): Promise<AuthResponse> =>
    api.post('/auth/register', data).then(res => res.data),
  
  login: (data: AuthRequest): Promise<AuthResponse> =>
    api.post('/auth/login', data).then(res => res.data),
  
  // Fetch currently authenticated user's profile (backend should expose this)
  getProfile: (): Promise<AuthResponse> =>
    api.get('/auth/me').then(res => res.data),
};

// User API
export const userAPI = {
  getAllUsers: (): Promise<User[]> =>
    api.get('/users/getall').then(res => res.data),
  
  getUserById: (id: number): Promise<User> =>
    api.get(`/users/${id}`).then(res => res.data),
  
  updateUser: (id: number, data: Partial<User>): Promise<User> =>
    api.put(`/users/${id}`, data).then(res => res.data),
  
  deleteUser: (id: number): Promise<void> =>
    api.post(`/users/delete/${id}`).then(res => res.data),
};

// Transfusion Requests API
export const transfusionAPI = {
  // send patientId as query param to match backend: POST /api/transfusion-requests?patientId=123
  createRequest: (patientId: number, data: Partial<TransfusionRequestDto>): Promise<TransfusionRequestDto> =>
    api.post(`/transfusion-requests?patientId=${encodeURIComponent(String(patientId))}`, data).then(res => res.data),
  
  getRequests: (params?: { status?: string; urgency?: string; bloodType?: string }): Promise<TransfusionRequestDto[]> =>
    api.get('/transfusion-requests', { params }).then(res => res.data.content || res.data),
  
  getRequestById: (id: number): Promise<TransfusionRequestDto> =>
    api.get(`/transfusion-requests/${id}`).then(res => res.data),
  
  getUrgentRequests: (): Promise<TransfusionRequestDto[]> =>
    api.get('/transfusion-requests/urgent').then(res => res.data),
  
  updateRequestStatus: (id: number, status: string): Promise<TransfusionRequestDto> =>
    api.put(`/transfusion-requests/${id}/status`, { status }).then(res => res.data),
  
  getRequestsByPatient: (patientId: number): Promise<TransfusionRequestDto[]> =>
    api.get(`/transfusion-requests/patient/${patientId}`).then(res => res.data),
  
  cancelRequest: (id: number): Promise<TransfusionRequestDto> =>
    api.post(`/transfusion-requests/${id}/cancel`).then(res => res.data),
};

// Matching API
export const matchingAPI = {
  getDonorsForRequest: (requestId: number): Promise<{ requestId: number; matchingDonors: DonorMatchDto[]; totalMatches: number }> =>
    api.get(`/matching/donors-for-request/${requestId}`).then(res => res.data),
  
  getRequestsForDonor: (donorId: number): Promise<TransfusionRequestDto[]> =>
    api.get(`/matching/requests-for-donor/${donorId}`).then(res => res.data),
  
  autoMatch: (requestId: number): Promise<{ requestId: number; message: string }> =>
    api.post(`/matching/auto-match/${requestId}`).then(res => res.data),
};

// Donation Responses API
export const donationResponseAPI = {
  createResponse: (data: Partial<DonationResponseDto>): Promise<DonationResponseDto> =>
    api.post('/donation-responses', data).then(res => res.data),
  
  getResponsesByRequest: (requestId: number): Promise<DonationResponseDto[]> =>
    api.get(`/donation-responses/request/${requestId}`).then(res => res.data),
  
  getResponsesByDonor: (donorId: number): Promise<DonationResponseDto[]> =>
    api.get(`/donation-responses/donor/${donorId}`).then(res => res.data),
  
  updateResponseStatus: (id: number, status: string): Promise<DonationResponseDto> =>
    api.put(`/donation-responses/${id}/status`, { status }).then(res => res.data),
};

// Dashboard API
export const dashboardAPI = {
  getStats: (): Promise<DashboardStatsDto> =>
    api.get('/dashboard/stats').then(res => res.data),
  
  getUrgentRequests: (): Promise<TransfusionRequestDto[]> =>
    api.get('/dashboard/urgent-requests').then(res => res.data),
  
  getRecentActivities: (): Promise<TransfusionRequestDto[]> =>
    api.get('/dashboard/recent-activities').then(res => res.data),
};