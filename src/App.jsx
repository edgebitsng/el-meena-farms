import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import { FaXmark } from "react-icons/fa6";

// 1. IMPORT THE DATA PROVIDER
import { AgroProvider } from './context/AgroContext'; 

function App() {
  const [view, setView] = useState('landing'); // 'landing' or 'dashboard'
  const [modal, setModal] = useState(null); // 'login', 'onboarding', 'cluster'
  const [onboardStep, setOnboardStep] = useState(1);
  const [userRole, setUserRole] = useState('admin'); // Default role for demo

  // --- ACTIONS ---
  const handleLogin = (e) => {
    if(e) e.preventDefault();
    setModal(null);
    setView('dashboard');
  };

  const handleLogout = () => {
    setView('landing');
  };

  return (
    <div className="font-sans text-gray-800 bg-gray-50 min-h-screen">
      
      {/* 1. ROUTING LOGIC */}
      {view === 'landing' ? (
        <LandingPage 
          onLogin={() => setModal('login')} 
          onSignup={() => setModal('onboarding')} 
        />
      ) : (
        // 2. WRAP DASHBOARD WITH THE DATA BRAIN
        <AgroProvider>
          <Dashboard 
            userRole={userRole}
            handleLogout={handleLogout} 
            openClusterModal={() => setModal('cluster')}
          />
        </AgroProvider>
      )}

      {/* 3. GLOBAL MODALS */}
      
      {/* Login Modal */}
      {modal === 'login' && (
        <div className="fixed inset-0 z-[100]">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModal(null)}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 fade-in">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-800">Welcome Back</h3>
              <button onClick={() => setModal(null)} className="text-gray-400 hover:text-gray-600"><FaXmark className="text-xl" /></button>
            </div>
            
            <form onSubmit={handleLogin} className="space-y-4">
              
              {/* Role Selection for Demo */}
              <div className="bg-yellow-50 border border-yellow-100 p-3 rounded-lg text-sm mb-4">
                <label className="block text-xs font-bold text-yellow-700 uppercase mb-1">Select Role (Demo Only)</label>
                <select 
                    className="w-full p-2 border rounded bg-white text-gray-700 focus:outline-none focus:border-agroGreen"
                    value={userRole}
                    onChange={(e) => setUserRole(e.target.value)}
                >
                    <option value="admin">Organization Admin</option>
                    <option value="staff">Field Staff</option>
                    <option value="investor">Investor</option>
                    <option value="buyer">Buyer</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Email</label>
                <input type="email" className="w-full p-3 border rounded-lg bg-gray-50 focus:border-agroGreen focus:outline-none" defaultValue="user@el-meena.com" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Password</label>
                <input type="password" className="w-full p-3 border rounded-lg bg-gray-50 focus:border-agroGreen focus:outline-none" defaultValue="password" />
              </div>
              <button type="submit" className="w-full bg-agroGreen text-white font-bold py-3 rounded-lg hover:bg-agroDark transition shadow-lg mt-2">Login</button>
            </form>
          </div>
        </div>
      )}

      {/* Onboarding Modal */}
      {modal === 'onboarding' && (
        <div className="fixed inset-0 z-[100]">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setModal(null); setOnboardStep(1); }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden fade-in">
            <div className="p-8">
              <div className="flex justify-between items-center mb-2">
                 <h3 className="text-2xl font-bold text-gray-800">
                   {onboardStep === 1 ? 'Create Account' : onboardStep === 2 ? 'Verify Email' : 'Setup Cluster'}
                 </h3>
                 <div className="text-sm text-agroGreen font-bold">Step {onboardStep}/3</div>
              </div>
              
              {onboardStep === 1 && (
                <div className="space-y-4 mt-4">
                  <input type="text" placeholder="Organization Name" className="w-full p-3 border rounded-lg focus:outline-none focus:border-agroGreen" />
                  <input type="email" placeholder="Email" className="w-full p-3 border rounded-lg focus:outline-none focus:border-agroGreen" />
                  <button onClick={() => setOnboardStep(2)} className="w-full bg-gray-900 text-white font-bold py-3 rounded-lg hover:bg-gray-800 mt-2">Continue</button>
                </div>
              )}

              {onboardStep === 2 && (
                <div className="mt-4">
                   <p className="text-gray-500 mb-6 text-sm">Enter the code sent to your email.</p>
                   <div className="flex gap-4 justify-center mb-6">
                      {[1,2,3,4].map(i => <input key={i} className="w-12 h-12 text-center text-xl border rounded-lg focus:border-agroGreen focus:outline-none" maxLength={1} />)}
                   </div>
                   <button onClick={() => setOnboardStep(3)} className="w-full bg-gray-900 text-white font-bold py-3 rounded-lg hover:bg-gray-800">Verify</button>
                </div>
              )}

              {onboardStep === 3 && (
                <div className="space-y-4 mt-4">
                  <input type="text" placeholder="Cluster Name" className="w-full p-3 border rounded-lg focus:outline-none focus:border-agroGreen" />
                  <div className="flex gap-4">
                    <input type="number" placeholder="Hectares" className="w-full p-3 border rounded-lg focus:outline-none focus:border-agroGreen" />
                    <select className="w-full p-3 border rounded-lg bg-white focus:outline-none focus:border-agroGreen"><option>Maize</option><option>Rice</option></select>
                  </div>
                  <button onClick={handleLogin} className="w-full bg-agroGreen text-white font-bold py-3 rounded-lg hover:bg-agroDark mt-2">Finish Setup</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Cluster Modal (Fallback if opened via state in App) */}
      {modal === 'cluster' && (
        <div className="fixed inset-0 z-[100]">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModal(null)}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-xl shadow-2xl p-6 fade-in">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Create New Cluster</h3>
                <button onClick={() => setModal(null)}><FaXmark /></button>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); alert('Cluster Created!'); setModal(null); }}>
                  <div className="space-y-4">
                      <input type="text" placeholder="Cluster Name" className="w-full p-2 border rounded" required />
                      <div className="flex gap-2">
                          <input type="number" placeholder="Hectares" className="w-full p-2 border rounded" required />
                          <input type="text" placeholder="GPS Lat/Long" className="w-full p-2 border rounded" />
                      </div>
                      <select className="w-full p-2 border rounded">
                          <option>Select Crop</option>
                          <option>Maize</option>
                          <option>Rice</option>
                      </select>
                      <button type="submit" className="w-full bg-agroGreen text-white font-bold py-2 rounded hover:bg-agroDark">Create Cluster</button>
                  </div>
              </form>
          </div>
      </div>
      )}

    </div>
  );
}

export default App;