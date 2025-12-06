import React, { useState } from 'react';
// FIXED: Using FaCartShopping instead of FaShoppingCart
import { 
  FaCartShopping, FaChartLine, FaTruck, FaStar, 
  FaPlus, FaBoxOpen, FaXmark, FaCloudArrowUp, FaPen
} from "react-icons/fa6";

const Marketplace = () => {
  const [isListModalOpen, setListModalOpen] = useState(false);

  // --- MOCK DATA ---
  const listings = [
    { id: 1, name: 'Premium Maize', price: '₦450/kg', qty: '500 kg', rating: 4.9, status: 'Active', emoji: '🌽' },
    { id: 2, name: 'Organic Rice', price: '₦680/kg', qty: '300 kg', rating: 4.7, status: 'Active', emoji: '🌾' },
    { id: 3, name: 'Fresh Cassava', price: '₦280/kg', qty: '800 kg', rating: 4.8, status: 'Active', emoji: '🥔' },
  ];

  const orders = [
    { id: 'ORD-2024-156', customer: 'AgriTrade Ltd', item: 'Premium Maize', amount: '₦225,000', status: 'Processing', color: 'bg-yellow-100 text-yellow-800' },
    { id: 'ORD-2024-155', customer: 'Fresh Market Co', item: 'Organic Rice', amount: '₦204,000', status: 'Shipped', color: 'bg-blue-100 text-blue-800' },
    { id: 'ORD-2024-154', customer: 'Global Foods', item: 'Cassava', amount: '₦112,000', status: 'Delivered', color: 'bg-green-100 text-green-800' },
  ];

  const reviews = [
    { name: 'Yusuf Ibrahim', comment: 'Excellent quality maize! Will order again.', product: 'Premium Maize', stars: 5 },
    { name: 'Sarah Chen', comment: 'Good rice quality, timely delivery.', product: 'Organic Rice', stars: 4 },
    { name: 'Michael Ojo', comment: 'Fresh produce, highly recommended!', product: 'Fresh Cassava', stars: 5 },
  ];

  return (
    <div className="fade-in h-full flex flex-col space-y-8 pb-10">
      
      {/* 1. HEADER */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Marketplace</h2>
        <button 
          onClick={() => setListModalOpen(true)}
          className="bg-[#D97706] text-white px-5 py-2.5 rounded-lg font-bold shadow-md hover:bg-orange-700 transition flex items-center gap-2"
        >
          <FaCartShopping /> List Product
        </button>
      </div>

      {/* 2. METRIC CARDS */}
      <div className="space-y-4">
        {/* Orange Card */}
        <div className="bg-[#D97706] rounded-xl p-4 text-white flex flex-col justify-center h-24 shadow-sm relative overflow-hidden">
            <FaCartShopping className="text-3xl mb-1 opacity-80" />
            <div className="text-3xl font-bold">127</div>
            <div className="text-sm font-medium opacity-90">Active Listings</div>
        </div>
        
        {/* Green Card */}
        <div className="bg-[#66BB6A] rounded-xl p-4 text-white flex flex-col justify-center h-24 shadow-sm relative overflow-hidden">
            <FaChartLine className="text-3xl mb-1 opacity-80" />
            <div className="text-3xl font-bold">₦8.2M</div>
            <div className="text-sm font-medium opacity-90">Total Sales</div>
        </div>

        {/* Blue Card */}
        <div className="bg-[#5B7CEB] rounded-xl p-4 text-white flex flex-col justify-center h-24 shadow-sm relative overflow-hidden">
            <FaTruck className="text-3xl mb-1 opacity-80" />
            <div className="text-3xl font-bold">45</div>
            <div className="text-sm font-medium opacity-90">Pending Orders</div>
        </div>

        {/* Purple Card */}
        <div className="bg-[#9B5DE5] rounded-xl p-4 text-white flex flex-col justify-center h-24 shadow-sm relative overflow-hidden">
            <FaStar className="text-3xl mb-1 opacity-80" />
            <div className="text-3xl font-bold">4.8</div>
            <div className="text-sm font-medium opacity-90">Avg Rating</div>
        </div>
      </div>

      {/* 3. PRODUCT LISTINGS */}
      <div>
        <h3 className="font-bold text-gray-900 text-lg mb-4">Your Product Listings</h3>
        <div className="flex flex-col gap-3">
            {listings.map((item) => (
                <div key={item.id} className="bg-[#FFFCF5] border border-orange-100 rounded-xl p-4 flex flex-col items-center text-center shadow-sm hover:shadow-md transition">
                    <div className="text-4xl mb-2">{item.emoji}</div>
                    
                    <div className="w-full flex justify-between items-end">
                        <div className="text-left">
                            <div className="font-bold text-gray-900 text-lg">{item.name}</div>
                            <div className="text-xs text-gray-500 mb-1">Quantity: {item.qty}</div>
                            <div className="text-xs text-gray-500 mb-1">Price: {item.price}</div>
                            <div className="text-xs text-gray-500">Rating: {item.rating} <FaStar className="inline text-yellow-400"/></div>
                            <div className="mt-2 inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                                {item.status}
                            </div>
                        </div>
                        
                        <div className="text-right">
                            <div className="text-xs text-gray-500 mb-1">{item.qty}</div>
                            <div className="text-green-700 font-bold text-lg mb-1">{item.price}</div>
                            <div className="text-yellow-500 text-sm font-bold mb-2"><FaStar className="inline"/> {item.rating}</div>
                            <button className="bg-[#D97706] text-white px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-orange-700 transition flex items-center gap-1">
                                <FaPen className="text-xs" /> Edit
                            </button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* 4. RECENT ORDERS */}
      <div>
        <h3 className="font-bold text-gray-900 text-lg mb-4">Recent Orders</h3>
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">
            {orders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-0 hover:bg-gray-50">
                    <div className="flex items-center gap-4">
                        {/* FIXED: Changed FaShoppingCart to FaCartShopping here */}
                        <div className="bg-orange-50 p-3 rounded-lg text-orange-600 text-xl"><FaCartShopping/></div>
                        <div>
                            <div className="font-bold text-gray-900">{order.id}</div>
                            <div className="text-xs text-gray-500">{order.customer} • {order.item}</div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="font-bold text-gray-900">{order.amount}</div>
                        <span className={`px-3 py-1 rounded-md text-xs font-bold ${order.color}`}>
                            {order.status}
                        </span>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* 5. REVIEWS */}
      <div>
        <h3 className="font-bold text-gray-900 text-lg mb-4">Customer Reviews</h3>
        <div className="flex flex-col gap-3">
            {reviews.map((review, i) => (
                <div key={i} className="bg-purple-50/50 border border-purple-100 rounded-xl p-4">
                    <div className="flex justify-between items-start mb-2">
                        <div className="font-bold text-gray-900">{review.name}</div>
                        <div className="text-yellow-400 flex text-sm">
                            {[...Array(5)].map((_, i) => (
                                <FaStar key={i} className={i < review.stars ? "" : "text-gray-300"} />
                            ))}
                        </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-1">"{review.comment}"</p>
                    <div className="text-xs text-gray-400">Product: {review.product}</div>
                </div>
            ))}
        </div>
      </div>

      {/* LIST PRODUCT MODAL */}
      {isListModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setListModalOpen(false)}></div>
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden fade-in">
                <div className="bg-[#D97706] p-6 text-white flex justify-between items-center">
                    <h3 className="text-xl font-bold">List New Produce</h3>
                    <button onClick={() => setListModalOpen(false)} className="hover:bg-white/20 p-2 rounded-full"><FaXmark/></button>
                </div>
                
                <form className="p-8 space-y-5" onSubmit={(e) => { e.preventDefault(); alert('Product Listed Successfully!'); setListModalOpen(false); }}>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-gray-400 hover:border-orange-500 hover:bg-orange-50 hover:text-orange-600 transition cursor-pointer">
                        <FaCloudArrowUp className="text-4xl mb-2" />
                        <span className="text-sm font-bold">Upload Produce Photos</span>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Product Title</label>
                        <input type="text" className="w-full p-3 border rounded-lg focus:border-orange-500 focus:outline-none" placeholder="e.g., Premium Maize" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Price (₦/kg)</label>
                            <input type="number" className="w-full p-3 border rounded-lg focus:border-orange-500 focus:outline-none" placeholder="0.00" />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Quantity (kg)</label>
                            <input type="number" className="w-full p-3 border rounded-lg focus:border-orange-500 focus:outline-none" placeholder="0" />
                        </div>
                    </div>
                    <button className="w-full bg-[#D97706] text-white font-bold py-3 rounded-lg hover:bg-orange-700 transition shadow-lg mt-2">Publish Listing</button>
                </form>
            </div>
        </div>
      )}

    </div>
  );
};

export default Marketplace;