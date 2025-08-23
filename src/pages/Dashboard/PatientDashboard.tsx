import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import RequestCard from '../../components/UI/RequestCard';
import type { TransfusionRequestDto } from '../../types/api';
import { useAuth } from '../../contexts/AuthContext';
import { transfusionAPI, dashboardAPI } from '../../services/api';

const PatientDashboard: React.FC = () => {
  const { user } = useAuth();
  const [myRequests, setMyRequests] = useState<TransfusionRequestDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      if (!user) {
        setIsLoading(false);
        return;
      }
      try {
        // prefer a patient-specific endpoint
        let requests: TransfusionRequestDto[] = [];
        try {
          requests = await transfusionAPI.getRequestsByPatient(user.id);
        } catch (e) {
          // fallback: fetch all and filter
          const all = await transfusionAPI.getRequests();
          requests = all.filter(r => Number(r.patientId) === Number(user.id));
        }

        await dashboardAPI.getStats().catch(() => null);

        if (!mounted) return;
        setMyRequests(requests || []);
      } catch (err) {
        console.error('Failed to load patient dashboard data', err);
      } finally {
        if (mounted) setIsLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  }, [user]);

  if (isLoading) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-20 w-20 border-b-2 border-red-600"></div>
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Patient Dashboard</h1>
          <p className="text-gray-600 mt-1">Track your transfusion requests and status</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <p className="text-gray-600 text-sm">Your Active Requests</p>
            <p className="text-2xl font-bold text-gray-800">{myRequests.length}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <p className="text-gray-600 text-sm">Estimated Wait</p>
            <p className="text-2xl font-bold text-red-600">~30 mins</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Your Requests</h2>
          <div className="space-y-4">
            {myRequests.length === 0 ? <div>No requests yet.</div> : (
              myRequests.map(r => (
                <RequestCard key={r.id} request={r} onUpdateStatus={() => {}} />
              ))
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Helpful Info</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg shadow-md">Check-in at hospital reception</div>
            <div className="bg-white p-4 rounded-lg shadow-md">Bring ID and blood group card</div>
            <div className="bg-white p-4 rounded-lg shadow-md">Contact support for urgent changes</div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PatientDashboard;
