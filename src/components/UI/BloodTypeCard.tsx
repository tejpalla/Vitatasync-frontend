import React from 'react';
import { Droplet } from 'lucide-react';

interface BloodTypeCardProps {
  bloodType: string;
  count: number;
  status: 'critical' | 'low' | 'normal' | 'good';
}

const BloodTypeCard: React.FC<BloodTypeCardProps> = ({ bloodType, count, status }) => {
  const statusColors = {
    critical: 'bg-red-50 border-red-200 text-red-800',
    low: 'bg-orange-50 border-orange-200 text-orange-800',
    normal: 'bg-blue-50 border-blue-200 text-blue-800',
    good: 'bg-green-50 border-green-200 text-green-800'
  };

  const dropletColors = {
    critical: 'text-red-600',
    low: 'text-orange-600',
    normal: 'text-blue-600',
    good: 'text-green-600'
  };

  return (
    <div className={`p-4 rounded-lg border-2 ${statusColors[status]}`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <Droplet className={`w-6 h-6 ${dropletColors[status]}`} />
            <span className="text-2xl font-bold">{bloodType}</span>
          </div>
          <p className="text-sm font-medium mt-1">{count} units available</p>
        </div>
        <div className={`px-2 py-1 rounded-full text-xs font-medium ${
          status === 'critical' ? 'bg-red-100 text-red-700' :
          status === 'low' ? 'bg-orange-100 text-orange-700' :
          status === 'normal' ? 'bg-blue-100 text-blue-700' :
          'bg-green-100 text-green-700'
        }`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </div>
      </div>
    </div>
  );
};

export default BloodTypeCard;