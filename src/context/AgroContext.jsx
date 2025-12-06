import React, { createContext, useState, useContext } from 'react';

const AgroContext = createContext();

export const AgroProvider = ({ children }) => {
  // --- 1. FINANCIAL STATE ---
  const [walletBalance, setWalletBalance] = useState(12450000); // ₦12.45M
  const [transactions, setTransactions] = useState([
    { id: 1, title: 'Seed Grant', date: 'Oct 24', amount: 5000000, type: 'credit', status: 'Completed' },
    { id: 2, title: 'Tractor Repair', date: 'Oct 20', amount: 1200000, type: 'debit', status: 'Pending' }
  ]);

  // --- 2. CLUSTER STATE ---
  const [clusters, setClusters] = useState([
    { id: 1, name: 'North Farm A', size: 25, crop: 'Maize', health: 'Excellent', score: 92, status: 'Active', img: 'https://images.pexels.com/photos/974314/pexels-photo-974314.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { id: 2, name: 'East Valley B', size: 18, crop: 'Rice', health: 'Good', score: 78, status: 'Harvesting', img: 'https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=600' },
    { id: 3, name: 'South Plains C', size: 32, crop: 'Cassava', health: 'Good', score: 85, status: 'Planting', img: 'https://images.pexels.com/photos/2255801/pexels-photo-2255801.jpeg?auto=compress&cs=tinysrgb&w=600' },
  ]);

  // --- 3. STAFF STATE ---
  const [staff, setStaff] = useState([
    { id: 'JO', name: 'John Okafor', role: 'Farm Manager', location: 'North Farm A', status: 'Active' },
    { id: 'AH', name: 'Amina Hassan', role: 'Agronomist', location: 'East Valley B', status: 'Active' },
    { id: 'DM', name: 'David Mensah', role: 'Field Officer', location: 'South Plains C', status: 'Active' },
  ]);

  // --- 4. IOT STATE ---
  const [iotDevices, setIotDevices] = useState([
    { id: 'SM-001', status: 'Online' }, { id: 'SM-002', status: 'Online' }, { id: 'SM-003', status: 'Offline' } // etc...
  ]);

  // --- ACTIONS (The Logic) ---
  
  // Add a new Cluster
  const addCluster = (newCluster) => {
    setClusters([...clusters, { ...newCluster, id: clusters.length + 1, health: 'Good', score: 80, status: 'Active' }]);
  };

  // Process a Transaction (Funding/Spending)
  const updateWallet = (amount, title, type) => {
    setWalletBalance(prev => type === 'credit' ? prev + amount : prev - amount);
    setTransactions([{ 
      id: Date.now(), title, date: 'Just now', amount, type, status: 'Completed' 
    }, ...transactions]);
  };

  // Add Staff
  const addStaff = (newStaff) => {
    setStaff([...staff, { ...newStaff, id: `SF-00${staff.length + 1}`, status: 'Active' }]);
  };

  // Calculated Metrics for Dashboard
  const totalHectares = clusters.reduce((acc, curr) => acc + parseInt(curr.size), 0);
  const activeStaffCount = staff.filter(s => s.status === 'Active').length;

  return (
    <AgroContext.Provider value={{
      walletBalance, transactions, updateWallet,
      clusters, addCluster, totalHectares,
      staff, addStaff, activeStaffCount,
      iotDevices
    }}>
      {children}
    </AgroContext.Provider>
  );
};

export const useAgro = () => useContext(AgroContext);