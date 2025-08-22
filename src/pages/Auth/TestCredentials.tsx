import React from 'react';
import { User, Key, Info } from 'lucide-react';

const TestCredentials: React.FC = () => {
  const testAccounts = [
    {
      role: 'Admin',
      email: 'admin@vitasync.com',
      password: 'admin123',
      description: 'Full system access'
    },
    {
      role: 'Donor',
      email: 'donor@vitasync.com',
      password: 'donor123',
      description: 'Can view requests and respond'
    },
    {
      role: 'Patient',
      email: 'patient@vitasync.com',
      password: 'patient123',
      description: 'Can create blood requests'
    }
  ];

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
      <div className="flex items-center space-x-2 mb-3">
        <Info className="w-5 h-5 text-blue-600" />
        <h3 className="font-medium text-blue-800">Test Credentials</h3>
      </div>
      
      <div className="space-y-3">
        {testAccounts.map((account, index) => (
          <div key={index} className="bg-white p-3 rounded border border-blue-100">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-800">{account.role}</span>
              <span className="text-xs text-gray-500">{account.description}</span>
            </div>
            
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div className="flex items-center space-x-2">
                <User className="w-3 h-3 text-gray-400" />
                <button
                  onClick={() => copyToClipboard(account.email)}
                  className="text-blue-600 hover:text-blue-800 font-mono"
                  title="Click to copy"
                >
                  {account.email}
                </button>
              </div>
              
              <div className="flex items-center space-x-2">
                <Key className="w-3 h-3 text-gray-400" />
                <button
                  onClick={() => copyToClipboard(account.password)}
                  className="text-blue-600 hover:text-blue-800 font-mono"
                  title="Click to copy"
                >
                  {account.password}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <p className="text-xs text-blue-600 mt-3">
        Click on email or password to copy. Make sure your backend server is running on localhost:8080
      </p>
    </div>
  );
};

export default TestCredentials;