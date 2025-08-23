import React, { useEffect, useState } from 'react';
import { Plus, Filter, Search } from 'lucide-react';
import Layout from '../../components/Layout/Layout';
import RequestCard from '../../components/UI/RequestCard';
import { transfusionAPI } from '../../services/api';
import type { TransfusionRequestDto } from '../../types/api';
import { useAuth } from '../../contexts/AuthContext';

const RequestsPage: React.FC = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState<TransfusionRequestDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [urgencyFilter, setUrgencyFilter] = useState('');
  const [bloodTypeFilter, setBloodTypeFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [newRequest, setNewRequest] = useState({
    bloodType: '',
    unitsRequired: 1,
    urgency: 'MEDIUM' as 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL',
    hospitalName: '',
    hospitalAddress: '',
    contactNumber: '',
    medicalReason: '',
    requiredBy: ''
  });

  // Map short form like 'B+' or enum 'B_POSITIVE' to backend enum 'B_POSITIVE'
  function shortBloodToEnum(bt: string | undefined | null): string {
    const fallback = 'O_POSITIVE';
    if (!bt) return fallback;
    const m: Record<string, string> = {
      'A+': 'A_POSITIVE', 'A_POSITIVE': 'A_POSITIVE', 'A-': 'A_NEGATIVE', 'A_NEGATIVE': 'A_NEGATIVE',
      'B+': 'B_POSITIVE', 'B_POSITIVE': 'B_POSITIVE', 'B-': 'B_NEGATIVE', 'B_NEGATIVE': 'B_NEGATIVE',
      'AB+': 'AB_POSITIVE', 'AB_POSITIVE': 'AB_POSITIVE', 'AB-': 'AB_NEGATIVE', 'AB_NEGATIVE': 'AB_NEGATIVE',
      'O+': 'O_POSITIVE', 'O_POSITIVE': 'O_POSITIVE', 'O-': 'O_NEGATIVE', 'O_NEGATIVE': 'O_NEGATIVE'
    };
    const key = bt.toString();
    return m[key] ?? fallback;
  }

  useEffect(() => {
    fetchRequests();
  }, [statusFilter, urgencyFilter, bloodTypeFilter]);

  const fetchRequests = async () => {
    setIsLoading(true);
    try {
      const params: any = {};
      if (statusFilter) params.status = statusFilter;
      if (urgencyFilter) params.urgency = urgencyFilter;
      if (bloodTypeFilter) params.bloodType = bloodTypeFilter;

      const data = await transfusionAPI.getRequests(params);
      setRequests(data);
    } catch (error) {
      console.error('Failed to fetch requests:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    // basic validation
    if (!newRequest.bloodType) return alert('Select blood type');
    if (!newRequest.unitsRequired || Number(newRequest.unitsRequired) <= 0) return alert('Units required must be > 0');
    if (!newRequest.hospitalName) return alert('Hospital name required');
    if (!newRequest.requiredBy) return alert('Required by date/time required');
    const reqDate = new Date(newRequest.requiredBy);
    if (isNaN(reqDate.getTime()) || reqDate <= new Date()) return alert('Required by must be a future date/time');

    try {
      const payload: Partial<TransfusionRequestDto> = {
        patientName: user.name,
        bloodType: shortBloodToEnum(newRequest.bloodType) as any,
        unitsRequired: Number(newRequest.unitsRequired),
        urgency: newRequest.urgency as any,
        hospitalName: newRequest.hospitalName,
        hospitalAddress: newRequest.hospitalAddress,
        contactNumber: newRequest.contactNumber,
        medicalReason: newRequest.medicalReason,
        requiredBy: newRequest.requiredBy
      };

      // pass patientId first so the client library sends ?patientId=... (matches backend @RequestParam)
      await transfusionAPI.createRequest(user.id, payload as any);
      setShowCreateModal(false);
      setNewRequest({ bloodType: '', unitsRequired: 1, urgency: 'MEDIUM', hospitalName: '', hospitalAddress: '', contactNumber: '', medicalReason: '', requiredBy: '' });
      fetchRequests();
    } catch (error) {
      console.error('Failed to create request:', error);
      alert('Failed to create request');
    }
  };

  const handleUpdateStatus = async (id: number, status: string) => {
    try {
      await transfusionAPI.updateRequestStatus(id, status);
      fetchRequests();
    } catch (error) {
      console.error('Failed to update status:', error);
    }
  };

  const filteredRequests = requests.filter(request =>
    (request.bloodType || '').toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
    (request.hospitalName || request.hospital || '').toString().toLowerCase().includes(searchTerm.toLowerCase()) ||
    (request.city || '').toString().toLowerCase().includes(searchTerm.toLowerCase())
  );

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
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Blood Requests</h1>
            <p className="text-gray-600 mt-1">Manage transfusion requests</p>
          </div>
          {(user?.role === 'PATIENT' || user?.role === 'ADMIN') && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>New Request</span>
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search requests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">All Statuses</option>
              <option value="PENDING">Pending</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="FULFILLED">Fulfilled</option>
              <option value="CANCELLED">Cancelled</option>
            </select>

            <select
              value={urgencyFilter}
              onChange={(e) => setUrgencyFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">All Urgencies</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>

            <select
              value={bloodTypeFilter}
              onChange={(e) => setBloodTypeFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">All Blood Types</option>
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <button
              onClick={() => {
                setStatusFilter('');
                setUrgencyFilter('');
                setBloodTypeFilter('');
                setSearchTerm('');
              }}
              className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
            >
              <Filter className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        </div>

        {/* Requests Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredRequests.map((request) => (
            <RequestCard
              key={request.id}
              request={request}
              onUpdateStatus={handleUpdateStatus}
            />
          ))}
        </div>

        {filteredRequests.length === 0 && (
          <div className="bg-white p-12 rounded-lg shadow-md text-center">
            <p className="text-gray-500 text-lg">No requests found</p>
            <p className="text-gray-400 mt-2">Try adjusting your filters or create a new request</p>
          </div>
        )}

        {/* Create Request Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Create Blood Request</h2>
              
              <form onSubmit={handleCreateRequest} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Blood Type
                    </label>
                    <select
                      value={newRequest.bloodType}
                      onChange={(e) => setNewRequest({...newRequest, bloodType: e.target.value})}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                      <option value="">Select</option>
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Units Required
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={newRequest.unitsRequired}
                      onChange={(e) => setNewRequest({...newRequest, unitsRequired: parseInt(e.target.value)})}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Urgency Level
                  </label>
                  <select
                    value={newRequest.urgency}
                    onChange={(e) => setNewRequest({...newRequest, urgency: e.target.value as any})}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hospital
                  </label>
                  <input
                    type="text"
                    value={newRequest.hospitalName}
                    onChange={(e) => setNewRequest({...newRequest, hospitalName: e.target.value})}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="Hospital name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Hospital Address
                  </label>
                  <input
                    type="text"
                    value={newRequest.hospitalAddress}
                    onChange={(e) => setNewRequest({...newRequest, hospitalAddress: e.target.value})}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="Address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contact Number
                  </label>
                  <input
                    type="text"
                    value={newRequest.contactNumber}
                    onChange={(e) => setNewRequest({...newRequest, contactNumber: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    placeholder="e.g. +1234567890"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Medical Reason (Optional)
                  </label>
                  <textarea
                    value={newRequest.medicalReason}
                    onChange={(e) => setNewRequest({...newRequest, medicalReason: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                    rows={3}
                    placeholder="Additional information"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Required By</label>
                  <input
                    type="datetime-local"
                    value={newRequest.requiredBy}
                    onChange={(e) => setNewRequest({...newRequest, requiredBy: e.target.value})}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div className="flex space-x-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 px-4 rounded-md transition-colors"
                  >
                    Create Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default RequestsPage;