import React from 'react';
import { Clock, MapPin, User, AlertTriangle } from 'lucide-react';
import { format, isValid } from 'date-fns';
import type { TransfusionRequestDto } from '../../types/api';

interface RequestCardProps {
  request: TransfusionRequestDto;
  onViewDetails?: (request: TransfusionRequestDto) => void;
  onUpdateStatus?: (id: number, status: string) => void;
}

const RequestCard: React.FC<RequestCardProps> = ({ request, onViewDetails, onUpdateStatus }) => {
  const urgencyColors = {
    LOW: 'bg-blue-50 text-blue-800 border-blue-200',
    MEDIUM: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    HIGH: 'bg-orange-50 text-orange-800 border-orange-200',
    CRITICAL: 'bg-red-50 text-red-800 border-red-200'
  };

  const statusColors = {
    PENDING: 'bg-gray-100 text-gray-800',
    IN_PROGRESS: 'bg-blue-100 text-blue-800',
    FULFILLED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800'
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            {request.bloodType} Blood Required
          </h3>
          <p className="text-gray-600">{request.requiredUnits} units needed</p>
        </div>
        <div className="flex flex-col items-end space-y-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${urgencyColors[request.urgency]}`}>
            {request.urgency === 'CRITICAL' && <AlertTriangle className="w-3 h-3 inline mr-1" />}
            {request.urgency}
          </span>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[request.status]}`}>
            {request.status}
          </span>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4" />
          <span>{request.hospital}, {request.city}</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Clock className="w-4 h-4" />
          <span>{
            (() => {
              try {
                const created = request.createdAt ? new Date(request.createdAt) : null;
                return created && isValid(created) ? format(created, 'MMM dd, yyyy HH:mm') : 'Unknown';
              } catch {
                return 'Unknown';
              }
            })()
          }</span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <User className="w-4 h-4" />
          <span>Patient ID: {request.patientId}</span>
        </div>
      </div>

      {request.notes && (
        <div className="mb-4">
          <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-md">{request.notes}</p>
        </div>
      )}

      <div className="flex space-x-2">
        {onViewDetails && (
          <button
            onClick={() => onViewDetails(request)}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-colors font-medium"
          >
            View Details
          </button>
        )}
        {onUpdateStatus && request.status === 'PENDING' && (
          <button
            onClick={() => onUpdateStatus(request.id, 'IN_PROGRESS')}
            className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg transition-colors font-medium"
          >
            Start Process
          </button>
        )}
      </div>
    </div>
  );
};

export default RequestCard;