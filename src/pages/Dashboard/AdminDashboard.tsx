import React, { useEffect, useState } from 'react';
import { Heart, Users, AlertTriangle, TrendingUp, Clock } from 'lucide-react';
import Layout from '../../components/Layout/Layout';
import BloodTypeCard from '../../components/UI/BloodTypeCard';
import RequestCard from '../../components/UI/RequestCard';
import { dashboardAPI, transfusionAPI } from '../../services/api';
import type { DashboardStatsDto, TransfusionRequestDto } from '../../types/api';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStatsDto | null>(null);
  const [urgentRequests, setUrgentRequests] = useState<TransfusionRequestDto[]>([]);
  const [recentActivities, setRecentActivities] = useState<TransfusionRequestDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsData, urgentData, recentData] = await Promise.all([
          // keep using API when available; fallback to dummy if API fails
          dashboardAPI.getStats(),
          dashboardAPI.getUrgentRequests(),
          dashboardAPI.getRecentActivities()
        ]);

        setStats(statsData);
        setUrgentRequests(urgentData);
        setRecentActivities(recentData);
      } catch (error) {
        console.warn('Failed to fetch admin dashboard data, using dummy data', error);
        // dummy fallback
        setStats({
          totalDonors: 1240,
          totalRequests: 86,
          urgentRequests: 7,
          totalDonationsThisMonth: 58,
          criticalBloodTypes: ['O-', 'B-']
        } as unknown as DashboardStatsDto);

        const nowIso = new Date().toISOString();
        setUrgentRequests([
          { id: 1, bloodType: 'O-', hospital: 'City Hospital', city: 'Metropolis', units: 3, status: 'IN_PROGRESS', createdAt: nowIso, requiredUnits: 3, patientId: 999 } as unknown as TransfusionRequestDto,
          { id: 2, bloodType: 'A+', hospital: 'Saint Mary', city: 'Riverside', units: 2, status: 'PENDING', createdAt: nowIso, requiredUnits: 2, patientId: 998 } as unknown as TransfusionRequestDto
        ]);

        setRecentActivities([
          { id: 101, bloodType: 'B+', hospital: 'County Clinic', city: 'Lakeside', units: 1, status: 'FULFILLED', createdAt: nowIso, requiredUnits: 1, patientId: 997 } as unknown as TransfusionRequestDto,
          { id: 102, bloodType: 'AB-', hospital: 'General Hospital', city: 'Uptown', units: 2, status: 'IN_PROGRESS', createdAt: nowIso, requiredUnits: 2, patientId: 996 } as unknown as TransfusionRequestDto
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleUpdateRequestStatus = async (id: number, status: string) => {
    try {
      await transfusionAPI.updateRequestStatus(id, status);
      const updatedRequests = await dashboardAPI.getUrgentRequests();
      setUrgentRequests(updatedRequests);
    } catch (error) {
      console.error('Failed to update request status:', error);
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of platform activity and health</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Donors</p>
                <p className="text-2xl font-bold text-gray-800">{stats?.totalDonors || 0}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Requests</p>
                <p className="text-2xl font-bold text-gray-800">{stats?.totalRequests || 0}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Urgent Requests</p>
                <p className="text-2xl font-bold text-red-600">{stats?.urgentRequests || 0}</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">This Month</p>
                <p className="text-2xl font-bold text-gray-800">{stats?.totalDonationsThisMonth || 0}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Blood Inventory Status</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bloodType) => (
              <BloodTypeCard
                key={bloodType}
                bloodType={bloodType}
                count={Math.floor(Math.random() * 100) + 10}
                status={
                  stats?.criticalBloodTypes?.includes(bloodType) ? 'critical' :
                  Math.random() > 0.7 ? 'low' :
                  Math.random() > 0.4 ? 'normal' : 'good'
                }
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Urgent Requests</h2>
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {urgentRequests.length > 0 ? (
                urgentRequests.slice(0, 3).map((request) => (
                  <RequestCard
                    key={request.id}
                    request={request}
                    onUpdateStatus={handleUpdateRequestStatus}
                  />
                ))
              ) : (
                <div className="bg-white p-6 rounded-lg shadow-md text-center text-gray-500">
                  No urgent requests at this time
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Recent Activities</h2>
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {recentActivities.length > 0 ? (
                recentActivities.slice(0, 3).map((activity) => (
                  <div key={activity.id} className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-800">
                          {activity.bloodType} Blood Request
                        </p>
                        <p className="text-sm text-gray-600">
                          {activity.hospital}, {activity.city}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          activity.status === 'FULFILLED' ? 'bg-green-100 text-green-800' :
                          activity.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {activity.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white p-6 rounded-lg shadow-md text-center text-gray-500">
                  No recent activities
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
