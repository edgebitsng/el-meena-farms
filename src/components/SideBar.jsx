import React from 'react';
import { 
  FaLeaf, FaTableColumns, FaMapLocationDot, FaUsersGear, 
  FaWallet, FaShop, FaChartPie, FaArrowRightFromBracket, FaXmark,
  FaCloudSun, FaWifi  
} from "react-icons/fa6";

const Sidebar = ({ activeTab, setActiveTab, sidebarOpen, setSidebarOpen, handleLogout, userRole = 'admin' }) => {
  
  // Menu Configuration with Role Access
  const menuItems = [
    { id: 'home', icon: <FaTableColumns className="w-5 h-5"/>, label: 'Dashboard', roles: ['admin', 'staff', 'investor'] },
    { id: 'weather', icon: <FaCloudSun className="w-5 h-5"/>, label: 'Weather', roles: ['admin', 'staff'] }, // <--- NEW
    { id: 'iot', icon: <FaWifi className="w-5 h-5"/>, label: 'IoT Devices', roles: ['admin', 'staff'] },     // <--- NEW
    { id: 'clusters', icon: <FaMapLocationDot className="w-5 h-5"/>, label: 'Clusters', roles: ['admin', 'staff', 'investor'] },
    { id: 'staff', icon: <FaUsersGear className="w-5 h-5"/>, label: 'Staff Mgmt', roles: ['admin'] },
    { id: 'funding', icon: <FaWallet className="w-5 h-5"/>, label: 'Funding', roles: ['admin', 'investor'] },
    { id: 'market', icon: <FaShop className="w-5 h-5"/>, label: 'Marketplace', roles: ['admin', 'buyer', 'investor'] },
    { id: 'reports', icon: <FaChartPie className="w-5 h-5"/>, label: 'Analytics', roles: ['admin', 'investor'] },
];

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-20 md:hidden"></div>}

      <aside className={`absolute md:relative z-30 w-64 h-full bg-agroDark text-white flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="h-20 flex items-center px-6 border-b border-white/10 justify-between">
          <div className="flex items-center">
            <FaLeaf className="text-agroAccent text-2xl mr-2" />
            <span className="font-bold text-xl">El-Meena</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-white"><FaXmark /></button>
        </div>
        
        {/* Role Badge */}
        <div className="px-6 py-4 border-b border-white/5">
            <div className="text-xs uppercase text-gray-400 font-bold tracking-wider">Current Role</div>
            <div className="text-sm font-semibold text-agroAccent capitalize">{userRole}</div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            {menuItems.map((item) => {
              // Hide if role doesn't match
              if (!item.roles.includes(userRole)) return null;

              return (
                <li 
                  key={item.id}
                  onClick={() => { setActiveTab(item.id); if(window.innerWidth < 768) setSidebarOpen(false); }}
                  className={`flex items-center px-6 py-3 text-sm font-medium cursor-pointer transition-all border-l-4 
                  ${activeTab === item.id ? 'bg-agroDark border-agroLight text-white' : 'border-transparent text-gray-300 hover:bg-agroDark hover:border-agroAccent'}`}
                >
                  {item.icon} <span className="ml-3">{item.label}</span>
                </li>
              );
            })}
          </ul>
        </nav>
        
        <div className="p-4 border-t border-white/10">
          <button onClick={handleLogout} className="flex items-center text-sm text-gray-400 hover:text-white w-full transition">
            <FaArrowRightFromBracket className="mr-2" /> Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;