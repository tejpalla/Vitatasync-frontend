import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, AlertCircle } from 'lucide-react';

const ConnectionStatus: React.FC = () => {
  const [isConnected, setIsConnected] = useState(true);
  const [apiStatus, setApiStatus] = useState<'checking' | 'connected' | 'disconnected'>('checking');

  useEffect(() => {
    const checkApiConnection = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/dashboard/stats', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('authToken')}`,
          },
        });

        if (response.ok || response.status === 401) {
          // 401 is expected without auth token, but means API is running
          setApiStatus('connected');
        } else {
          setApiStatus('disconnected');
        }
      } catch (error) {
        console.error('API connection check failed:', error);
        setApiStatus('disconnected');
      }
    };

    // Check connection immediately
    checkApiConnection();

    // Check connection every 30 seconds
    const interval = setInterval(checkApiConnection, 30000);

    // Listen for online/offline events
    const handleOnline = () => setIsConnected(true);
    const handleOffline = () => setIsConnected(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearInterval(interval);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!isConnected) {
    return (
      <div className="fixed top-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg flex items-center space-x-2 z-50">
        <WifiOff className="w-4 h-4" />
        <span className="text-sm">No internet connection</span>
      </div>
    );
  }

  if (apiStatus === 'disconnected') {
    return (
      <div className="fixed top-4 right-4 bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-2 rounded-lg flex items-center space-x-2 z-50">
        <AlertCircle className="w-4 h-4" />
        <span className="text-sm">API server not responding (localhost:8080)</span>
      </div>
    );
  }

  if (apiStatus === 'connected') {
    return (
      <div className="fixed top-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-2 rounded-lg flex items-center space-x-2 z-50 opacity-75">
        <Wifi className="w-4 h-4" />
        <span className="text-sm">API Connected</span>
      </div>
    );
  }

  return null;
};

export default ConnectionStatus;