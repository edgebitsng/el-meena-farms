import React, { useState } from 'react';
import { FaPlus, FaMapLocationDot, FaSeedling, FaLocationDot, FaXmark } from "react-icons/fa6";
import { useAgro } from '../../context/AgroContext'; // Import Context

const ClusterManager = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // 1. USE CONTEXT DATA
  const { clusters, addCluster } = useAgro();

  const [newCluster, setNewCluster] = useState({ name: '', size: '', crop: 'Maize' });

  const handleAddCluster = (e) => {
    e.preventDefault();
    
    // Select Image based on crop
    let imgUrl = 'https://images.pexels.com/photos/2886937/pexels-photo-2886937.jpeg?auto=compress&cs=tinysrgb&w=600';
    if(newCluster.crop === 'Rice') imgUrl = 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=600';
    if(newCluster.crop === 'Alfalfa') imgUrl = 'https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=600';

    // 2. WRITE TO CONTEXT
    addCluster({
      name: newCluster.name,
      size: newCluster.size,
      crop: newCluster.crop,
      location: 'GPS: 9.08, 8.67',
      img: imgUrl
    });

    setIsModalOpen(false);
    setNewCluster({ name: '', size: '', crop: 'Maize' });
  };

  return (
    <div className="fade-in flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Cluster Management</h2>
          <p className="text-sm text-gray-500">Monitor hectares, crop cycles, and geolocation.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)} 
          className="bg-agroGreen text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-agroDark shadow-lg flex items-center gap-2 transition-transform hover:-translate-y-0.5"
        >
          <FaPlus /> Add New Cluster
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* LIST */}
        <div className="lg:col-span-1 space-y-4 overflow-y-auto pr-2 h-full">
          {clusters.map((cluster) => (
            <div key={cluster.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition cursor-pointer group flex flex-col">
              <div className="h-32 relative overflow-hidden">
                <img src={cluster.img} alt={cluster.crop} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-3 left-4 text-white">
                    <h3 className="font-bold text-lg leading-none">{cluster.name}</h3>
                    <p className="text-xs opacity-90 flex items-center gap-1 mt-1"><FaLocationDot className="text-[10px]"/> {cluster.location}</p>
                </div>
                <span className="absolute top-3 right-3 bg-white/20 backdrop-blur-md text-white text-xs px-2 py-1 rounded border border-white/20 shadow-sm">{cluster.status}</span>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-center mb-3">
                     <div className="flex gap-2">
                        <span className="bg-green-50 text-green-700 px-2 py-1 rounded text-xs font-bold border border-green-100 flex items-center gap-1"><FaSeedling/> {cluster.crop}</span>
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold border border-gray-200">{cluster.size} Ha</span>
                     </div>
                </div>
                <button className="w-full border border-gray-200 text-gray-500 rounded-lg py-2 text-xs font-bold hover:bg-agroGreen hover:text-white hover:border-agroGreen transition">View Analytics</button>
              </div>
            </div>
          ))}
        </div>

        {/* MAP */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col h-full overflow-hidden relative">
          <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur px-4 py-2 rounded-lg shadow-sm border border-white/50">
            <h3 className="font-bold text-gray-700 flex items-center gap-2 text-sm"><FaMapLocationDot className="text-agroGreen"/> Live Satellite Feed</h3>
          </div>
          <div className="relative flex-1 bg-emerald-900 w-full group h-full">
            <img src="https://images.pexels.com/photos/1483880/pexels-photo-1483880.jpeg?auto=compress&cs=tinysrgb&w=1200" alt="Map" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>
            {/* Dynamic Pins */}
            {clusters.map((cluster, i) => (
                <div key={cluster.id} style={{ top: `${30 + (i*15)}%`, left: `${20 + (i*20)}%` }} className="absolute group/pin cursor-pointer hover:z-20 transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="relative"><div className={`w-6 h-6 ${cluster.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'} rounded-full border-2 border-white shadow-xl relative animate-pulse`}></div></div>
                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-white px-3 py-2 rounded-lg shadow-xl text-xs font-bold hidden group-hover/pin:block whitespace-nowrap z-30 border border-gray-100">
                        {cluster.name} <div className="text-green-600 font-normal">{cluster.crop}</div>
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white transform rotate-45 border-r border-b border-gray-100"></div>
                    </div>
                </div>
            ))}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden fade-in">
            <div className="bg-agroDark p-6 text-white flex justify-between items-center">
              <h3 className="text-xl font-bold">New Cluster Setup</h3>
              <button onClick={() => setIsModalOpen(false)} className="hover:bg-white/20 p-2 rounded-full transition"><FaXmark /></button>
            </div>
            <form onSubmit={handleAddCluster} className="p-8 space-y-6">
              <div><label className="block text-sm font-bold text-gray-700 mb-2">Cluster Name</label><input type="text" required placeholder="e.g., Southern Highland Fields" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-agroGreen" value={newCluster.name} onChange={e => setNewCluster({...newCluster, name: e.target.value})} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-bold text-gray-700 mb-2">Total Hectares</label><input type="number" required placeholder="100" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-agroGreen" value={newCluster.size} onChange={e => setNewCluster({...newCluster, size: e.target.value})} /></div>
                <div><label className="block text-sm font-bold text-gray-700 mb-2">Primary Crop</label><select className="w-full p-3 border border-gray-300 rounded-lg bg-white" value={newCluster.crop} onChange={e => setNewCluster({...newCluster, crop: e.target.value})}><option>Maize</option><option>Rice</option><option>Sorghum</option><option>Alfalfa</option><option>Soybeans</option></select></div>
              </div>
              <button type="submit" className="w-full px-4 py-3 bg-agroGreen text-white font-bold rounded-lg hover:bg-agroDark shadow-lg mt-4">Create Cluster</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClusterManager;