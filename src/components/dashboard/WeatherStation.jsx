import React from 'react';
import { 
  FaLocationDot, FaCloudSun, FaDroplet, FaWind, FaTemperatureHigh, 
  FaSun, FaCloudRain, FaCloud, FaCircleExclamation, FaLeaf 
} from "react-icons/fa6";

const WeatherStation = () => {
  
  // --- MOCK DATA ---
  const forecast = [
    { day: 'Mon', high: '30°', low: '20°', icon: <FaSun className="text-yellow-500"/> },
    { day: 'Tue', high: '31°', low: '21°', icon: <FaSun className="text-yellow-500"/> },
    { day: 'Wed', high: '32°', low: '22°', icon: <FaSun className="text-yellow-500"/> },
    { day: 'Thu', high: '33°', low: '23°', icon: <FaSun className="text-yellow-500"/> },
    { day: 'Fri', high: '34°', low: '24°', icon: <FaSun className="text-yellow-500"/> },
    { day: 'Sat', high: '35°', low: '25°', icon: <FaSun className="text-yellow-500"/> },
    { day: 'Sun', high: '36°', low: '26°', icon: <FaSun className="text-yellow-500"/> },
  ];

  const suitability = [
    { crop: 'Maize', desc: 'Current conditions ideal for growth. Temperature and humidity within optimal range.', status: 'Optimal' },
    { crop: 'Rice', desc: 'Current conditions ideal for growth. Temperature and humidity within optimal range.', status: 'Optimal' },
    { crop: 'Cassava', desc: 'Current conditions ideal for growth. Temperature and humidity within optimal range.', status: 'Optimal' },
  ];

  return (
    <div className="fade-in h-full flex flex-col space-y-10 pb-10">
      
      {/* 1. CURRENT WEATHER HERO */}
      <div className="bg-gradient-to-r from-[#60A5FA] to-[#3B82F6] rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-20"><FaCloud size={100} /></div>
        
        {/* Top Location Line */}
        <div className="mb-6 relative z-10">
            <h2 className="text-3xl font-bold mb-1">Current Weather</h2>
            <div className="flex items-center gap-2 opacity-90 text-sm">
                <FaLocationDot /> Abuja, FCT, Nigeria
            </div>
        </div>

        {/* Main Temp */}
        <div className="flex items-center gap-6 mb-8 relative z-10">
            <div className="text-8xl font-bold">29°C</div>
            <div className="text-2xl font-medium mt-4">Partly Cloudy</div>
        </div>

        {/* Glass Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex flex-col justify-center">
                <FaDroplet className="text-2xl mb-2 opacity-80"/>
                <div className="text-3xl font-bold">68%</div>
                <div className="text-sm opacity-80">Humidity</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex flex-col justify-center">
                <FaWind className="text-2xl mb-2 opacity-80"/>
                <div className="text-3xl font-bold">12 km/h</div>
                <div className="text-sm opacity-80">Wind Speed</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 flex flex-col justify-center">
                <FaTemperatureHigh className="text-2xl mb-2 opacity-80"/>
                <div className="text-3xl font-bold">28-31°C</div>
                <div className="text-sm opacity-80">Range</div>
            </div>
        </div>
      </div>

      {/* 2. WEATHER ALERTS */}
      <div>
        <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-900 text-xl">Weather Alerts</h3>
            <button className="bg-[#E0E7FF] text-[#4338CA] px-4 py-1.5 rounded text-sm font-bold hover:bg-[#C7D2FE]">View Details</button>
        </div>
        <div className="space-y-4">
            {/* Heat Alert */}
            <div className="bg-[#FEFCE8] border border-yellow-100 rounded-xl p-5 flex items-start gap-4 shadow-sm">
                <div className="bg-yellow-100 p-3 rounded-lg text-yellow-600 text-xl"><FaSun /></div>
                <div>
                    <h4 className="font-bold text-yellow-800">High Temperature</h4>
                    <p className="text-sm text-yellow-700 mt-1">Expected 32°C tomorrow</p>
                    <p className="text-xs text-yellow-600 mt-2 font-medium uppercase">Consider Irrigation</p>
                </div>
            </div>
            {/* Rain Alert */}
            <div className="bg-[#EFF6FF] border border-blue-100 rounded-xl p-5 flex items-start gap-4 shadow-sm">
                <div className="bg-blue-100 p-3 rounded-lg text-blue-600 text-xl"><FaDroplet /></div>
                <div>
                    <h4 className="font-bold text-blue-800">Low Rainfall</h4>
                    <p className="text-sm text-blue-700 mt-1">Below average this week</p>
                    <p className="text-xs text-blue-600 mt-2 font-medium uppercase">Monitor Soil Moisture</p>
                </div>
            </div>
        </div>
      </div>

      {/* 3. 7-DAY FORECAST */}
      <div>
        <h3 className="font-bold text-gray-900 text-xl mb-4">7-Day Forecast</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {forecast.map((day, i) => (
                <div key={i} className="bg-[#F8FAFC] border border-gray-100 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:shadow-md transition">
                    <div className="font-bold text-gray-700 mb-2">{day.day}</div>
                    <div className="text-4xl mb-3">{day.icon}</div>
                    <div className="text-2xl font-bold text-gray-900">{day.high}</div>
                    <div className="text-xs text-gray-400">{day.low}</div>
                </div>
            ))}
        </div>
      </div>

      {/* 4. CROP SUITABILITY */}
      <div>
        <h3 className="font-bold text-gray-900 text-xl mb-4">Crop Suitability Recommendations</h3>
        <div className="space-y-4">
            {suitability.map((item, i) => (
                <div key={i} className="bg-[#F0FDF4] border border-green-100 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between shadow-sm">
                    <div className="mb-4 md:mb-0">
                        <h4 className="font-bold text-gray-900 text-lg mb-2">{item.crop}</h4>
                        <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                    <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
                        {item.status}
                    </span>
                </div>
            ))}
        </div>
      </div>

    </div>
  );
};

export default WeatherStation;