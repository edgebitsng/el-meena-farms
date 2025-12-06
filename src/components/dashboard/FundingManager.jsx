import React, { useState } from 'react';
import { 
  FaWallet, FaChartLine, FaCube, FaHandHoldingDollar, 
  FaFilePdf, FaFileExcel, FaCloudArrowUp, FaPlus, FaXmark,
  FaTractor, FaSolarPanel, FaSeedling, FaWater
} from "react-icons/fa6";
import { useAgro } from '../../context/AgroContext'; // Import Context

const FundingManager = () => {
  const { walletBalance, updateWallet } = useAgro(); // USE CONTEXT
  const [isFundModalOpen, setFundModalOpen] = useState(false);
  const [reqAmount, setReqAmount] = useState('');

  // Format Helper
  const formatNaira = (amount) => new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 }).format(amount);

  const handleRequest = (e) => {
    e.preventDefault();
    updateWallet(parseInt(reqAmount), 'Funding Request', 'credit');
    setFundModalOpen(false);
    setReqAmount('');
    alert("Funding Approved & Wallet Updated!");
  };

  // MOCK ASSETS
  const assets = [
    { name: 'Irrigation System', cost: '₦450,000', depreciation: '8%', status: 'Active', icon: <FaWater/>, color: 'bg-blue-100 text-blue-600' },
    { name: 'Tractor JD-500', cost: '₦1,200,000', depreciation: '12%', status: 'Active', icon: <FaTractor/>, color: 'bg-orange-100 text-orange-600' },
    { name: 'Fertilizer Stock', cost: '₦180,000', depreciation: '0%', status: 'In Use', icon: <FaSeedling/>, color: 'bg-green-100 text-green-600' },
    { name: 'Solar Panels', cost: '₦320,000', depreciation: '5%', status: 'Active', icon: <FaSolarPanel/>, color: 'bg-yellow-100 text-yellow-600' },
  ];

  return (
    <div className="fade-in h-full flex flex-col space-y-8 pb-10">
      
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Funding & Financial Management</h2>
        <button onClick={() => setFundModalOpen(true)} className="bg-agroGreen text-white px-5 py-2.5 rounded-lg font-bold shadow-md hover:bg-agroDark transition flex items-center gap-2">
          <FaPlus /> Apply for Funding
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#55A574] text-white p-6 rounded-xl shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group">
            <FaWallet className="absolute right-4 top-4 text-4xl opacity-20 group-hover:scale-110 transition"/>
            <div className="text-3xl font-bold">{formatNaira(walletBalance)}</div>
            <div className="text-sm font-medium opacity-90">Wallet Balance</div>
        </div>
        <div className="bg-[#5B7CEB] text-white p-6 rounded-xl shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group">
            <FaHandHoldingDollar className="absolute right-4 top-4 text-4xl opacity-20 group-hover:scale-110 transition"/>
            <div className="text-3xl font-bold">₦5.8M</div>
            <div className="text-sm font-medium opacity-90">Total Funding</div>
        </div>
        <div className="bg-[#9B5DE5] text-white p-6 rounded-xl shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group">
            <FaCube className="absolute right-4 top-4 text-4xl opacity-20 group-hover:scale-110 transition"/>
            <div className="text-3xl font-bold">₦1.2M</div>
            <div className="text-sm font-medium opacity-90">Asset Value</div>
        </div>
        <div className="bg-[#D69636] text-white p-6 rounded-xl shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group">
            <FaChartLine className="absolute right-4 top-4 text-4xl opacity-20 group-hover:scale-110 transition"/>
            <div className="text-3xl font-bold">145%</div>
            <div className="text-sm font-medium opacity-90">ROI</div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-gray-800 text-lg">Asset Tracking</h3>
        <div className="grid gap-3">
            {assets.map((asset, i) => (
                <div key={i} className="bg-purple-50/50 border border-purple-100 rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg text-xl ${asset.color}`}>{asset.icon}</div>
                        <div><div className="font-bold text-gray-900">{asset.name}</div><div className="text-xs text-gray-500">{asset.cost}</div></div>
                    </div>
                    <div className="text-right"><span className="bg-green-100 text-green-700 text-[10px] px-2 py-1 rounded font-bold uppercase">{asset.status}</span><div className="text-xs text-gray-500 mt-1">Depreciation: {asset.depreciation}</div></div>
                </div>
            ))}
        </div>
      </div>

      {isFundModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setFundModalOpen(false)}></div>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden fade-in">
                <div className="bg-agroGreen p-6 text-white flex justify-between items-center">
                    <h3 className="text-xl font-bold">New Funding Application</h3>
                    <button onClick={() => setFundModalOpen(false)} className="hover:bg-white/20 p-2 rounded-full"><FaXmark/></button>
                </div>
                <form className="p-8 space-y-4" onSubmit={handleRequest}>
                    <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Funding Type</label><select className="w-full p-3 border rounded-lg"><option>Cash Funding</option><option>Asset Procurement</option></select></div>
                    <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Amount (₦)</label><input type="number" required className="w-full p-3 border rounded-lg" placeholder="0.00" value={reqAmount} onChange={e => setReqAmount(e.target.value)} /></div>
                    <button className="w-full bg-agroGreen text-white font-bold py-3 rounded-lg hover:bg-agroDark shadow-lg">Submit Application</button>
                </form>
            </div>
        </div>
      )}

    </div>
  );
};

export default FundingManager;