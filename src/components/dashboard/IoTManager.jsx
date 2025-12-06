import React, { useState } from 'react';
import { Line } from 'react-chartjs-2';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, 
  Title, Tooltip, Legend, Filler 
} from 'chart.js';
import { 
  FaWifi, FaPlus, FaXmark, FaQrcode, FaBell, FaChartArea, 
  FaDroplet, FaTemperatureHalf, FaCloudRain, FaWind, FaFlask 
} from "react-icons/fa6";

// Register ChartJS components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

const IoTManager = () => {
  const [isAddModalOpen, setAddModalOpen] = useState(false);

  // --- MOCK DATA ---
  const devices = [
    { id: 'SM-001', name: 'Soil Moisture', type: 'moisture', location: 'North Farm A', reading: '65%', battery: 87, status: 'Online', icon: <FaWifi/>, color: 'bg-green-50 text-green-600' },
    { id: 'TEMP-002', name: 'Temperature', type: 'temp', location: 'North Farm A', reading: '28°C', battery: 92, status: 'Online', icon: <FaWifi/>, color: 'bg-green-50 text-green-600' },
    { id: 'PH-003', name: 'pH Sensor', type: 'ph', location: 'East Valley B', reading: '6.5', battery: 78, status: 'Online', icon: <FaWifi/>, color: 'bg-green-50 text-green-600' },
    { id: 'RAIN-004', name: 'Rainfall', type: 'rain', location: 'South Plains C', reading: '12mm', battery: 45, status: 'Weak Signal', icon: <FaWifi/>, color: 'bg-yellow-50 text-yellow-600' },
    { id: 'HUM-005', name: 'Humidity', type: 'humidity', location: 'North Farm A', reading: '68%', battery: 91, status: 'Online', icon: <FaWifi/>, color: 'bg-green-50 text-green-600' },
  ];

  // --- CHART CONFIG ---
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: { 
        x: { grid: { display: false }, ticks: { color: '#9CA3AF', font: { size: 10 } } }, 
        y: { display: false } 
    },
    elements: { line: { tension: 0.4 }, point: { radius: 0 } }
  };

  const moistureData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Moisture',
      data: [60, 62, 58, 65, 63, 68, 65],
      borderColor: '#4ADE80', // Light Green
      backgroundColor: 'rgba(74, 222, 128, 0.1)',
      fill: true,
    }]
  };

  const tempData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      label: 'Temperature',
      data: [26, 28, 30, 29, 27, 28, 29],
      borderColor: '#FACC15', // Yellow
      backgroundColor: 'rgba(250, 204, 21, 0.1)',
      fill: true,
    }]
  };

  return (
    <div className="fade-in h-full flex flex-col space-y-8 pb-10">
      
      {/* 1. HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">IoT Device Management</h2>
        <button 
            onClick={() => setAddModalOpen(true)}
            className="bg-[#5B7CEB] text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 shadow-md flex items-center gap-2 transition"
        >
          <FaPlus /> Register Device
        </button>
      </div>

      {/* 2. STATS ROW (The 4 Colored Cards) */}
      <div className="space-y-4">
        {/* Blue Card */}
        <div className="bg-[#5B7CEB] rounded-xl p-4 text-white flex flex-col justify-center h-28 shadow-sm relative overflow-hidden">
            <FaWifi className="text-3xl mb-2 opacity-80" />
            <div className="text-4xl font-bold">48</div>
            <div className="text-sm font-medium opacity-90">Total Devices</div>
        </div>
        
        {/* Green Card */}
        <div className="bg-[#66BB6A] rounded-xl p-4 text-white flex flex-col justify-center h-28 shadow-sm relative overflow-hidden">
            <FaChartArea className="text-3xl mb-2 opacity-80" />
            <div className="text-4xl font-bold">46</div>
            <div className="text-sm font-medium opacity-90">Active</div>
        </div>

        {/* Gold/Orange Card */}
        <div className="bg-[#D69636] rounded-xl p-4 text-white flex flex-col justify-center h-28 shadow-sm relative overflow-hidden">
            <FaBell className="text-3xl mb-2 opacity-80" />
            <div className="text-4xl font-bold">2</div>
            <div className="text-sm font-medium opacity-90">Alerts</div>
        </div>

        {/* Purple Card */}
        <div className="bg-[#9B5DE5] rounded-xl p-4 text-white flex flex-col justify-center h-28 shadow-sm relative overflow-hidden">
            <FaChartArea className="text-3xl mb-2 opacity-80" />
            <div className="text-4xl font-bold">98%</div>
            <div className="text-sm font-medium opacity-90">Uptime</div>
        </div>
      </div>

      {/* 3. DEVICE LIST */}
      <div>
        <h3 className="font-bold text-gray-900 text-lg mb-4">All Devices</h3>
        <div className="flex flex-col gap-3">
            {devices.map((device) => (
                <div key={device.id} className="bg-white border border-gray-100 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between shadow-sm hover:shadow-md transition">
                    <div className="flex items-center gap-4 w-full md:w-auto mb-3 md:mb-0">
                        <div className={`p-4 rounded-xl ${device.color}`}>
                            {device.type === 'moisture' && <FaDroplet className="text-xl"/>}
                            {device.type === 'temp' && <FaTemperatureHalf className="text-xl"/>}
                            {device.type === 'ph' && <FaFlask className="text-xl"/>}
                            {device.type === 'rain' && <FaCloudRain className="text-xl"/>}
                            {device.type === 'humidity' && <FaWind className="text-xl"/>}
                        </div>
                        <div>
                            <div className="font-bold text-gray-900 text-lg">{device.name} <span className="text-gray-400 text-xs font-normal">({device.id})</span></div>
                            <div className="text-sm text-gray-500">{device.location}</div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between w-full md:w-auto gap-8">
                        <div className="text-right">
                            <div className="text-2xl font-bold text-gray-900">{device.reading}</div>
                            <div className="text-xs text-gray-400">Current Reading</div>
                        </div>
                        <div className="text-right">
                            <div className={`text-lg font-bold ${device.battery < 50 ? 'text-yellow-600' : 'text-green-600'}`}>{device.battery}%</div>
                            <div className="text-xs text-gray-400">Battery</div>
                        </div>
                        <button className="bg-[#E0E7FF] text-[#4338CA] px-5 py-2 rounded-lg text-sm font-bold hover:bg-[#C7D2FE] transition">
                            Details
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* 4. CHARTS */}
      <div className="space-y-6">
        {/* Chart 1 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Soil Moisture Trend</h3>
            <div className="h-48 bg-[#F0FDF4] rounded-xl p-4">
                <Line data={moistureData} options={chartOptions} />
            </div>
        </div>

        {/* Chart 2 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4">Temperature Variations</h3>
            <div className="h-48 bg-[#FEFCE8] rounded-xl p-4">
                <Line data={tempData} options={chartOptions} />
            </div>
        </div>
      </div>

      {/* REGISTER DEVICE MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setAddModalOpen(false)}></div>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden fade-in">
                <div className="bg-gray-900 p-5 text-white flex justify-between items-center">
                    <h3 className="font-bold flex items-center gap-2"><FaPlus /> Register New Sensor</h3>
                    <button onClick={() => setAddModalOpen(false)}><FaXmark/></button>
                </div>
                
                <div className="p-8 flex flex-col items-center text-center">
                    <div className="border-4 border-agroGreen rounded-xl p-4 mb-6 bg-white shadow-inner">
                        <FaQrcode className="text-9xl text-gray-800" />
                    </div>
                    <p className="text-gray-600 font-medium mb-6">Scan the QR code on the device casing to automatically register it to the network.</p>
                    <button className="w-full bg-agroGreen text-white font-bold py-3 rounded-lg hover:bg-agroDark transition">Scan Now</button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default IoTManager;