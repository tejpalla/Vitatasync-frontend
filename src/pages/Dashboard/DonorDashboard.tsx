import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import BloodTypeCard from '../../components/UI/BloodTypeCard';
import { useAuth } from '../../contexts/AuthContext';
import { transfusionAPI, donationResponseAPI } from '../../services/api';
import type { TransfusionRequestDto } from '../../types/api';

const DonorDashboard: React.FC = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<TransfusionRequestDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const all = await transfusionAPI.getRequests();
        // quick heuristic: filter open requests and (optional) matching blood type
        const open = all.filter(r => !r.status || r.status === 'OPEN' || r.status === 'PENDING' || r.status === 'IN_PROGRESS');
        const filtered = (user?.bloodType && typeof user.bloodType === 'string') ? open.filter(r => {
          try { return (r.bloodType || '').toString().includes((user.bloodType as string).split('_')[0]); } catch { return true; }
        }) : open;
        if (!mounted) return;
        setRequests(filtered);
      } catch (e) {
        console.error('Failed to load requests', e);
      } finally {
        if (mounted) setIsLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [user]);

  async function respond(requestId?: number) {
    if (!user || !requestId) return alert('Login required');
    try {
      const payload = { donorId: user.id, requestId, status: 'INTERESTED' } as any;
      const res = await donationResponseAPI.createResponse(payload);
      alert('Response sent');
      console.log('Response', res);
    } catch (err) {
      console.error('Failed to respond', err);
      alert('Failed to send response');
    }
  }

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
          <h1 className="text-3xl font-bold text-gray-800">Donor Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your donations and availability</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <p className="text-gray-600 text-sm">Next Drive</p>
            <p className="text-2xl font-bold text-gray-800">{new Date().toLocaleDateString()}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <p className="text-gray-600 text-sm">Your Donor Score</p>
            <p className="text-2xl font-bold text-green-600">Gold</p>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Nearby Blood Needs</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bt => (
              <BloodTypeCard key={bt} bloodType={bt} count={Math.floor(Math.random()*40)} status={Math.random()>0.8? 'low' : 'normal'} />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Available Requests</h2>
          <div className="space-y-3">
            {requests.map(r => (
              <div key={r.id} className="p-3 border rounded flex justify-between items-center">
                <div>
                  <div className="font-semibold">{r.patientName || 'Patient'} — {r.bloodType}</div>
                  <div className="text-sm text-gray-600">{r.hospitalName || r.hospital} • {r.urgency}</div>
                </div>
                <div>
                  <button onClick={()=> respond(r.id)} className="btn btn-primary btn-sm">Respond</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DonorDashboard;
