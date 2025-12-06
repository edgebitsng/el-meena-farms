import React from 'react';
import { Bar } from 'react-chartjs-2';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend 
} from 'chart.js';
// FIXED: Verified imports to prevent crashes
import { 
  FaChartBar, FaArrowTrendUp, FaHeartPulse, FaNairaSign, 
  FaFilePdf, FaFileExcel, FaDownload, FaWandMagicSparkles, 
  FaSeedling, FaDroplet, FaChartLine 
} from "react-icons/fa6";

// Register ChartJS
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const AnalyticsReports = () => {
    
  // --- MOCK DATA ---
  
  // 1. Metric Cards
  const metrics = [
    { label: 'Total Yield (kg)', value: '4.2T', icon: <FaChartBar/>, color: 'bg-[#6366F1]' }, // Indigo/Blue
    { label: 'Growth Rate', value: '+18%', icon: <FaArrowTrendUp/>, color: 'bg-[#66BB6A]' }, // Green
    { label: 'Avg Health Score', value: '87%', icon: <FaHeartPulse/>, color: 'bg-[#8B5CF6]' }, // Purple
    { label: 'Revenue', value: '₦12.5M', icon: <FaNairaSign/>, color: 'bg-[#D69636]' }, // Gold
  ];

  // 2. Yield Predictions
  const predictions = [
    { farm: 'North Farm A', crop: 'Maize', predicted: '12.5T', actual: '11.8T', accuracy: '94%', color: 'text-indigo-600' },
    { farm: 'East Valley B', crop: 'Rice', predicted: '8.2T', actual: '8.5T', accuracy: '96%', color: 'text-indigo-600' },
    { farm: 'South Plains C', crop: 'Cassava', predicted: '15.0T', actual: '-', accuracy: 'Pending', color: 'text-indigo-600' },
  ];

  // 3. Reports
  const reports = [
    { title: 'Monthly Yield Report', date: 'Nov 2024', size: '2.4 MB', type: 'PDF' },
    { title: 'Quarterly Financial Summary', date: 'Q4 2024', size: '1.8 MB', type: 'Excel' },
    { title: 'Cluster Health Analysis', date: 'Nov 30, 2024', size: '3.1 MB', type: 'PDF' },
    { title: 'IoT Device Performance', date: 'Nov 2024', size: '1.5 MB', type: 'PDF' },
    { title: 'Staff Productivity Report', date: 'Nov 2024', size: '890 KB', type: 'Excel' },
    { title: 'Market Price Trends', date: 'Nov 2024', size: '2.0 MB', type: 'PDF' },
  ];

  // 4. Chart Data
  const chartData = {
    labels: ['North A', 'East B', 'South C', 'West D'],
    datasets: [{
      label: 'Performance',
      data: [92, 78, 85, 88],
      backgroundColor: ['#66BB6A', '#5B7CEB', '#8B5CF6', '#D69636'],
      borderRadius: 8,
      barThickness: 40,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
        x: { grid: { display: false } },
        y: { display: false, max: 100 }
    }
  };

  return (
    // FIXED: Removed 'h-full' to allow scrolling content to expand naturally
    <div className="fade-in flex flex-col space-y-10 pb-20">
      
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
        <button className="bg-[#6366F1] text-white px-5 py-2.5 rounded-lg font-bold shadow-md hover:bg-indigo-700 transition flex items-center gap-2">
            <FaFilePdf /> Generate Report
        </button>
      </div>

      {/* 1. METRIC BANNERS */}
      <div className="flex flex-col gap-4">
        {metrics.map((m, i) => (
            <div key={i} className={`${m.color} text-white rounded-xl p-6 shadow-sm flex flex-col justify-center h-28 relative overflow-hidden group transition hover:shadow-lg`}>
                <div className="text-4xl opacity-20 absolute top-4 left-4">{m.icon}</div>
                <div className="relative z-10 pl-2">
                    <div className="text-4xl font-bold mb-1">{m.value}</div>
                    <div className="text-sm font-medium opacity-90">{m.label}</div>
                </div>
            </div>
        ))}
      </div>

      {/* 2. YIELD PREDICTIONS */}
      <div>
        <h3 className="font-bold text-gray-900 text-xl mb-4">Yield Predictions</h3>
        <div className="flex flex-col gap-4">
            {predictions.map((p, i) => (
                <div key={i} className="bg-[#F8F9FE] border border-indigo-50 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between shadow-sm hover:border-indigo-200 transition">
                    <div className="mb-4 md:mb-0 w-full md:w-1/3">
                        <div className="font-bold text-gray-800 text-lg">{p.farm}</div>
                        <div className="text-gray-500 text-sm">{p.crop}</div>
                    </div>
                    <div className="flex justify-between w-full md:w-1/2 px-4">
                        <div>
                            <div className="text-xs text-gray-500 uppercase mb-1">Predicted</div>
                            <div className={`text-2xl font-bold ${p.color}`}>{p.predicted}</div>
                        </div>
                        <div>
                            <div className="text-xs text-gray-500 uppercase mb-1">Actual</div>
                            <div className="text-2xl font-bold text-gray-900">{p.actual}</div>
                        </div>
                    </div>
                    <div className="w-full md:w-auto text-right mt-4 md:mt-0">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${p.accuracy === 'Pending' ? 'bg-gray-200 text-gray-600' : 'bg-green-100 text-green-700'}`}>
                            {p.accuracy === 'Pending' ? 'Pending' : `${p.accuracy} Accurate`}
                        </span>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* 3. CLUSTER PERFORMANCE CHART */}
      <div>
        <h3 className="font-bold text-gray-900 text-xl mb-4">Cluster Performance</h3>
        <div className="bg-[#F8F9FE] border border-indigo-50 rounded-xl p-8 h-64 relative">
            <Bar data={chartData} options={chartOptions} />
            {/* Custom Labels overlay */}
            <div className="absolute top-4 left-0 w-full flex justify-around px-8 pointer-events-none">
                <span className="font-bold text-gray-800">92%</span>
                <span className="font-bold text-gray-800">78%</span>
                <span className="font-bold text-gray-800">85%</span>
                <span className="font-bold text-gray-800">88%</span>
            </div>
        </div>
      </div>

      {/* 4. REPORT LIBRARY */}
      <div>
        <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900 text-xl">Report Library</h3>
            <div className="flex gap-2">
                <button className="bg-[#E0E7FF] text-[#4338CA] px-4 py-1.5 rounded text-sm font-bold hover:bg-[#C7D2FE]">Filter</button>
                <button className="border border-gray-300 text-gray-600 px-4 py-1.5 rounded text-sm font-bold hover:bg-gray-50 flex items-center gap-2">
                    <FaDownload/> Export All
                </button>
            </div>
        </div>
        <div className="bg-[#F8F9FE] border border-indigo-50 rounded-xl p-2 flex flex-col gap-2">
            {reports.map((r, i) => (
                <div key={i} className="bg-white p-4 rounded-lg shadow-sm flex items-center justify-between hover:shadow-md transition cursor-pointer">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg text-lg ${r.type === 'PDF' ? 'bg-indigo-50 text-indigo-600' : 'bg-green-50 text-green-600'}`}>
                            {r.type === 'PDF' ? <FaFilePdf/> : <FaFileExcel/>}
                        </div>
                        <div>
                            <div className="font-bold text-gray-800">{r.title}</div>
                            <div className="text-xs text-gray-500">{r.date}</div>
                        </div>
                    </div>
                    <div className="text-right flex items-center gap-4">
                        <span className="text-xs text-gray-400 hidden sm:block">{r.size}</span>
                        <span className={`text-[10px] font-bold px-2 py-1 rounded ${r.type === 'PDF' ? 'bg-indigo-100 text-indigo-700' : 'bg-green-100 text-green-700'}`}>
                            {r.type}
                        </span>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* 5. AI INSIGHTS (Fixed Container) */}
      <div className="bg-[#8B5CF6] rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-6 relative z-10">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm shadow-inner">
                <FaWandMagicSparkles className="text-2xl" />
            </div>
            <h3 className="text-2xl font-bold">AI-Powered Insights</h3>
        </div>

        {/* Insight Cards Wrapper */}
        <div className="space-y-4 relative z-10">
            {/* Insight 1 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow-lg hover:bg-white/20 transition">
                <div className="flex items-center gap-2 font-bold text-[#FCD34D] mb-1 text-lg">
                    <FaSeedling /> Optimal Planting Recommendation
                </div>
                <p className="text-sm text-white/90 leading-relaxed">
                    Based on weather patterns, consider planting maize in North Farm A within the next 2 weeks for optimal yield.
                </p>
            </div>

            {/* Insight 2 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow-lg hover:bg-white/20 transition">
                <div className="flex items-center gap-2 font-bold text-[#93C5FD] mb-1 text-lg">
                    <FaDroplet /> Irrigation Alert
                </div>
                <p className="text-sm text-white/90 leading-relaxed">
                    Soil moisture levels in East Valley B are trending low. Increase irrigation by 15% to maintain optimal crop health.
                </p>
            </div>

            {/* Insight 3 */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow-lg hover:bg-white/20 transition">
                <div className="flex items-center gap-2 font-bold text-[#86EFAC] mb-1 text-lg">
                    <FaChartLine /> Market Opportunity
                </div>
                <p className="text-sm text-white/90 leading-relaxed">
                    Rice prices are expected to increase by 12% in the next quarter. Consider holding current inventory for better returns.
                </p>
            </div>
        </div>
      </div>

    </div>
  );
};

export default AnalyticsReports;