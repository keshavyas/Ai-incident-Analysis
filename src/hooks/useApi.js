import { useState } from 'react';
import { mockScans, mockStats, saveMockScans } from '../mockData';

export const useApi = () => {
  const [loading, setLoading] = useState(false);

  const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const getScans = async (userId, isAdmin = false) => {
    setLoading(true);
    await delay(300);
    setLoading(false);
    
    // Admin sees all, user sees only their own
    if (isAdmin) {
      return mockScans;
    }
    return mockScans.filter(scan => scan.userId === userId);
  };

  const getScanById = async (scanId) => {
    setLoading(true);
    await delay(200);
    setLoading(false);
    return mockScans.find(scan => scan.id === scanId);
  };

  const processVideoPayload = async (file, userId) => {
    setLoading(true);
    await delay(2500); 
    setLoading(false);
    
    // Create highly realistic simulated data for the new scan
    const newScan = {
      id: `SCAN-${userId.split('@')[0].toUpperCase()}-NEW-${Math.floor(Math.random() * 1000)}`,
      userId,
      date: new Date().toISOString(),
      location: 'Custom Uploaded Feed',
      type: 'FIRE / THEFT',
      duration: 180,
      incidents: [
        { timestamp: '00:45-52s', description: 'FIRE activity detected in designated zone.', severity: 'CRITICAL', confidence: 94 },
        { timestamp: '01:23-28s', description: 'THEFT activity detected. Suspects identified.', severity: 'HIGH', confidence: 87 }
      ],
      status: 'COMPLETED',
      threatScore: 94,
      photoUrl: 'https://picsum.photos/seed/demo1/800/450'
    };
    
    mockScans.unshift(newScan);
    saveMockScans(mockScans); // write back to localstorage mock
    return newScan;
  }

  return { loading, getScans, getScanById, processVideoPayload, mockStats };
};
