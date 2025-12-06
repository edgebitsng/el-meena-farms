import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import ClusterManager from '../components/dashboard/ClusterMAnager';
import StaffManager from '../components/dashboard/StaffManager';
import FundingManager from '../components/dashboard/FundingManager';
import Marketplace from '../components/dashboard/Marketplace';
import AnalyticsReports from '../components/dashboard/AnalyticsReports';
import WeatherStation from '../components/dashboard/WeatherStation';
import IoTManager from '../components/dashboard/IoTManager';
import { useAgro } from '../context/AgroContext';

import { 
  FaBars, FaCloudSun, FaBell, FaLocationDot, FaWifi, FaUsers, 
  FaHeartPulse, FaSeedling, FaTemperatureHalf, FaDroplet, FaWind, 
  FaCircleCheck // Fixed Icon
} from "react-icons/fa6";

const Dashboard = ({ handleLogout, openClusterModal, userRole }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // CONSUME CONTEXT DATA
  const { walletBalance, totalHectares, activeStaffCount, iotDevices, clusters } = useAgro();

  // Helper for Currency
  const formatNaira = (amount) => {
    return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(amount);
  };

  // MOCK DATA (For static widgets not yet in context)
  const iotStatus = [
    { name: 'Soil Moisture', location: 'North Farm A', value: '65%', status: 'Normal', color: 'bg-blue-100 text-blue-800', icon: <FaWifi/> },
    { name: 'Temperature', location: 'North Farm A', value: '28°C', status: 'Normal', color: 'bg-blue-100 text-blue-800', icon: <FaWifi/> },
    { name: 'pH Sensor', location: 'East Valley B', value: '6.5', status: 'Optimal', color: 'bg-green-100 text-green-800', icon: <FaWifi/> },
    { name: 'Rainfall', location: 'South Plains C', value: '12mm', status: 'Low', color: 'bg-yellow-100 text-yellow-800', icon: <FaWifi/> },
  ];

  const activities = [
    { title: 'Irrigation completed', location: 'North Farm A', time: '2 hours ago' },
    { title: 'Fertilizer applied', location: 'East Valley B', time: '5 hours ago' },
    { title: 'Pest control spraying', location: 'South Plains C', time: '1 day ago' },
    { title: 'Harvest scheduled', location: 'North Farm A', time: '2 days ago' },
  ];

  return (
    <div className="flex h-screen overflow-hidden relative font-sans text-gray-800">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
        handleLogout={handleLogout}
        userRole={userRole} 
      />

      <div className="flex-1 flex flex-col h-screen overflow-hidden bg-gray-50">
        
        {/* TOP HEADER */}
        <header className="h-20 bg-white/90 backdrop-blur-md shadow-sm flex justify-between items-center px-8 z-20 sticky top-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="md:hidden text-gray-600 hover:text-agroGreen transition"><FaBars className="text-xl" /></button>
            <div>
                <h1 className="font-bold text-2xl text-gray-900 tracking-tight">
                {activeTab === 'home' && 'Farm Command Center'}
                {activeTab === 'weather' && 'Weather Station'}
                {activeTab === 'iot' && 'IoT Device Management'}
                {activeTab === 'clusters' && 'Cluster Management'}
                {activeTab === 'staff' && 'Staff Directory'}
                {activeTab === 'funding' && 'Financial Overview'}
                {activeTab === 'market' && 'Global Marketplace'}
                {activeTab === 'reports' && 'Reports & Analytics'}
                </h1>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-3 bg-blue-50 px-4 py-2 rounded-full border border-blue-100">
                <FaCloudSun className="text-yellow-500 text-lg" />
                <div className="text-xs">
                    <div className="font-bold text-gray-700">29°C, Kaduna</div>
                    <div className="text-blue-600 font-medium">Partly Cloudy</div>
                </div>
            </div>
            <button className="relative text-gray-400 hover:text-agroGreen transition">
              <FaBell className="text-xl"/> 
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-agroGreen to-emerald-800 text-white flex items-center justify-center font-bold shadow-md ring-2 ring-white cursor-pointer capitalize">
               {userRole ? userRole.charAt(0) : 'A'}
            </div>
          </div>
        </header>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 overflow-y-auto p-8 relative scroll-smooth">
          
          {/* 1. OVERVIEW TAB */}
          {activeTab === 'home' && (
            <div className="fade-in space-y-8 pb-10">
              
              {/* METRIC BARS (LINKED TO CONTEXT) */}
              <div className="space-y-4">
                {/* Green Bar: Clusters */}
                <div className="bg-[#66BB6A] text-white rounded-xl p-5 shadow-sm flex items-center justify-between h-24 relative overflow-hidden">
                    <div>
                        <div className="text-sm font-medium opacity-90 mb-1">Total Clusters</div>
                        <div className="text-4xl font-bold">{clusters.length}</div>
                        <div className="text-xs opacity-80 mt-1">{totalHectares} Hectares</div>
                    </div>
                    <FaLocationDot className="text-5xl opacity-20" />
                </div>
                {/* Blue Bar: IoT */}
                <div className="bg-[#5B7CEB] text-white rounded-xl p-5 shadow-sm flex items-center justify-between h-24 relative overflow-hidden">
                    <div>
                        <div className="text-sm font-medium opacity-90 mb-1">IoT Devices</div>
                        <div className="text-4xl font-bold">{iotDevices.length}</div>
                        <div className="text-xs opacity-80 mt-1">All Active</div>
                    </div>
                    <FaWifi className="text-5xl opacity-20" />
                </div>
                {/* Purple Bar: Staff */}
                <div className="bg-[#8B5CF6] text-white rounded-xl p-5 shadow-sm flex items-center justify-between h-24 relative overflow-hidden">
                    <div>
                        <div className="text-sm font-medium opacity-90 mb-1">Active Staff</div>
                        <div className="text-4xl font-bold">{activeStaffCount}</div>
                        <div className="text-xs opacity-80 mt-1">On Duty</div>
                    </div>
                    <FaUsers className="text-5xl opacity-20" />
                </div>
                {/* Gold Bar: Wallet */}
                <div className="bg-[#D69636] text-white rounded-xl p-5 shadow-sm flex items-center justify-between h-24 relative overflow-hidden">
                    <div>
                        <div className="text-sm font-medium opacity-90 mb-1">Wallet Balance</div>
                        <div className="text-4xl font-bold">{formatNaira(walletBalance)}</div>
                        <div className="text-xs opacity-80 mt-1">Available Funds</div>
                    </div>
                    <FaHeartPulse className="text-5xl opacity-20" />
                </div>
              </div>

              {/* ACTIVE CLUSTERS (FROM CONTEXT) */}
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-4">Active Clusters</h3>
                <div className="space-y-3">
                    {clusters.slice(0, 3).map((cluster, i) => (
                        <div key={i} className="bg-white border border-gray-100 rounded-xl p-4 flex items-center justify-between shadow-sm hover:shadow-md transition">
                            <div>
                                <h4 className="font-bold text-gray-900">{cluster.name}</h4>
                                <div className="text-xs text-gray-500 mt-1 flex gap-3">
                                    <span><FaLocationDot className="inline mr-1"/> {cluster.size} Ha</span>
                                    <span><FaSeedling className="inline mr-1"/> {cluster.crop}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className={`px-3 py-1 rounded text-xs font-bold bg-green-100 text-green-800`}>{cluster.health}</span>
                                <span className="text-2xl font-bold text-gray-800">{cluster.score}%</span>
                            </div>
                        </div>
                    ))}
                </div>
              </div>

              {/* WEATHER WIDGET */}
              <div className="bg-[#7CA5F8] text-white rounded-2xl p-8 shadow-lg relative overflow-hidden">
                 <FaCloudSun className="absolute right-4 top-4 text-6xl opacity-20" />
                 <div className="text-lg font-bold mb-6">Weather</div>
                 
                 <div className="flex flex-col items-center justify-center mb-8">
                    <div className="text-6xl font-bold mb-2">29°C</div>
                    <div className="text-lg opacity-90">Partly Cloudy</div>
                 </div>

                 <div className="flex justify-around text-center mb-8">
                    <div><FaDroplet className="text-2xl mx-auto mb-1 opacity-80"/><div className="font-bold">68%</div></div>
                    <div><FaWind className="text-2xl mx-auto mb-1 opacity-80"/><div className="font-bold">12 km/h</div></div>
                    <div><FaTemperatureHalf className="text-2xl mx-auto mb-1 opacity-80"/><div className="font-bold">Normal</div></div>
                 </div>
              </div>

              {/* RECENT ACTIVITIES */}
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-4">Recent Activities</h3>
                <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
                    {activities.map((act, i) => (
                        <div key={i} className="flex items-start gap-3 p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition">
                            <div className="mt-1"><FaCircleCheck className="text-green-500 text-xs"/></div>
                            <div className="flex-1">
                                <div className="font-bold text-gray-800 text-sm">{act.title}</div>
                                <div className="text-xs text-gray-500">{act.location}</div>
                            </div>
                            <div className="text-xs text-gray-400">{act.time}</div>
                        </div>
                    ))}
                </div>
              </div>

            </div>
          )}

          {/* 2. DYNAMIC MODULES */}
          {activeTab === 'weather' && <WeatherStation />}
          {activeTab === 'iot' && <IoTManager />}
          {activeTab === 'clusters' && <ClusterManager />}
          {activeTab === 'staff' && <StaffManager />}
          {activeTab === 'funding' && <FundingManager />}
          {activeTab === 'market' && <Marketplace />}
          {activeTab === 'reports' && <AnalyticsReports />}

        </main>
      </div>
    </div>
  );
};

export default Dashboard;