import React, { useState } from 'react';
// FIXED: Removed 'FaCheckCircle', using 'FaCircleCheck' instead
import { 
  FaUserPlus, FaUsers, FaUserCheck, FaCalendarCheck, FaChartLine, 
  FaClock, FaLocationDot, FaEllipsisVertical, FaCircleCheck
} from "react-icons/fa6";

const StaffManager = () => {
  const [isTaskModalOpen, setTaskModalOpen] = useState(false);

  // --- MOCK DATA ---
  const staffList = [
    { id: 'JO', name: 'John Okafor', role: 'Farm Manager', location: 'North Farm A', tasks: 12, status: 'Active', color: 'bg-purple-600' },
    { id: 'AH', name: 'Amina Hassan', role: 'Agronomist', location: 'East Valley B', tasks: 8, status: 'Active', color: 'bg-purple-600' },
    { id: 'DM', name: 'David Mensah', role: 'Field Officer', location: 'South Plains C', tasks: 15, status: 'Active', color: 'bg-purple-600' },
    { id: 'GA', name: 'Grace Adeyemi', role: 'Supervisor', location: 'North Farm A', tasks: 10, status: 'Off Duty', color: 'bg-purple-600' },
    { id: 'IM', name: 'Ibrahim Musa', role: 'Irrigation Tech', location: 'East Valley B', tasks: 9, status: 'Active', color: 'bg-purple-600' },
  ];

  const dailyTasks = [
    // FIXED: Used <FaCircleCheck /> here
    { title: 'Morning Irrigation', assignee: 'John Okafor', time: '06:00 AM', status: 'Completed', color: 'bg-green-100 text-green-700', icon: <FaCircleCheck/> },
    { title: 'Soil Testing', assignee: 'Amina Hassan', time: '09:00 AM', status: 'In Progress', color: 'bg-blue-100 text-blue-700', icon: <FaClock/> },
    { title: 'Pest Inspection', assignee: 'David Mensah', time: '11:00 AM', status: 'Pending', color: 'bg-gray-100 text-gray-700', icon: <FaCalendarCheck/> },
    { title: 'Fertilizer Application', assignee: 'Ibrahim Musa', time: '02:00 PM', status: 'Pending', color: 'bg-gray-100 text-gray-700', icon: <FaCalendarCheck/> },
  ];

  return (
    <div className="fade-in h-full flex flex-col space-y-8 pb-10">
      
      {/* 1. HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Staff Management</h2>
        <button 
          onClick={() => setTaskModalOpen(true)}
          className="bg-[#8B5CF6] text-white px-5 py-2.5 rounded-lg font-bold shadow-md hover:bg-purple-700 transition flex items-center gap-2"
        >
          <FaUserPlus /> Add Staff
        </button>
      </div>

      {/* 2. METRIC CARDS (Full Width Colored Rows) */}
      <div className="space-y-4">
        {/* Purple Card */}
        <div className="bg-[#8B5CF6] rounded-xl p-4 text-white flex flex-col justify-center h-24 shadow-sm relative overflow-hidden">
            <FaUsers className="text-3xl mb-1 opacity-80" />
            <div className="text-3xl font-bold">28</div>
            <div className="text-sm font-medium opacity-90">Total Staff</div>
        </div>
        
        {/* Green Card */}
        <div className="bg-[#66BB6A] rounded-xl p-4 text-white flex flex-col justify-center h-24 shadow-sm relative overflow-hidden">
            <FaUserCheck className="text-3xl mb-1 opacity-80" />
            <div className="text-3xl font-bold">24</div>
            <div className="text-sm font-medium opacity-90">Active Today</div>
        </div>

        {/* Blue Card */}
        <div className="bg-[#5B7CEB] rounded-xl p-4 text-white flex flex-col justify-center h-24 shadow-sm relative overflow-hidden">
            <FaCalendarCheck className="text-3xl mb-1 opacity-80" />
            <div className="text-3xl font-bold">156</div>
            <div className="text-sm font-medium opacity-90">Tasks Completed</div>
        </div>

        {/* Gold Card */}
        <div className="bg-[#D69636] rounded-xl p-4 text-white flex flex-col justify-center h-24 shadow-sm relative overflow-hidden">
            <FaChartLine className="text-3xl mb-1 opacity-80" />
            <div className="text-3xl font-bold">94%</div>
            <div className="text-sm font-medium opacity-90">Performance</div>
        </div>
      </div>

      {/* 3. TEAM MEMBERS LIST */}
      <div>
        <h3 className="font-bold text-gray-900 text-lg mb-4">Team Members</h3>
        <div className="flex flex-col gap-3">
            {staffList.map((staff) => (
                <div key={staff.id} className="bg-white border border-gray-100 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between shadow-sm hover:shadow-md transition">
                    <div className="flex items-center gap-4 w-full md:w-auto mb-3 md:mb-0">
                        <div className={`w-12 h-12 rounded-full ${staff.color} text-white flex items-center justify-center font-bold text-lg`}>
                            {staff.id}
                        </div>
                        <div>
                            <div className="font-bold text-gray-900 text-lg">{staff.name}</div>
                            <div className="text-sm text-gray-500">{staff.role} • <span className="text-red-400 text-xs"><FaLocationDot className="inline"/> {staff.location}</span></div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between w-full md:w-auto gap-8">
                        <div className="text-center">
                            <div className="text-xl font-bold text-[#8B5CF6]">{staff.tasks}</div>
                            <div className="text-xs text-gray-400">Tasks</div>
                        </div>
                        <span className={`px-4 py-1 rounded-md text-sm font-medium ${staff.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                            {staff.status}
                        </span>
                        <button className="bg-[#F3E8FF] text-[#7C3AED] px-5 py-2 rounded-lg text-sm font-bold hover:bg-[#E9D5FF] transition">
                            View Profile
                        </button>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* 4. TODAY'S TASKS */}
      <div>
        <h3 className="font-bold text-gray-900 text-lg mb-4">Today's Tasks</h3>
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
            {dailyTasks.map((task, i) => (
                <div key={i} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50">
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg text-xl ${task.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                            {task.icon}
                        </div>
                        <div>
                            <div className="font-bold text-gray-900">{task.title}</div>
                            <div className="text-xs text-gray-500">{task.assignee} • {task.time}</div>
                        </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${task.color}`}>
                        {task.status}
                    </span>
                </div>
            ))}
        </div>
      </div>

      {/* 5. ATTENDANCE OVERVIEW */}
      <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-900 text-lg">Attendance Overview</h3>
            <FaUserCheck className="text-green-500 text-2xl"/>
        </div>
        
        <div className="mb-4">
            <div className="text-3xl font-bold text-green-600">24/28</div>
            <div className="text-sm text-gray-500">Present Today</div>
        </div>

        {/* Heatmap Bars */}
        <div className="grid grid-cols-7 gap-2 h-16 items-end">
            {/* Mon-Fri (Green) */}
            {[1,2,3,4,5].map((d) => (
                <div key={d} className="w-full bg-green-500 rounded-t-md h-full opacity-80 hover:opacity-100 transition"></div>
            ))}
            {/* Sat-Sun (Gray) */}
            <div className="w-full bg-gray-200 rounded-t-md h-1/3"></div>
            <div className="w-full bg-gray-200 rounded-t-md h-1/3"></div>
        </div>
        <div className="grid grid-cols-7 gap-2 text-center text-xs text-gray-400 mt-2">
            <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
        </div>
        
        <div className="flex justify-between mt-4 text-xs text-gray-500">
            <span>Weekly Avg: 96%</span>
            <span>Monthly: 94%</span>
        </div>
      </div>

    </div>
  );
};

export default StaffManager;