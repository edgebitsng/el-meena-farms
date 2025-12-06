import React, { useState, useEffect } from 'react';
// FIXED: Updated icons to match the new modules (FaCloudSun for Weather)
import { 
  FaLeaf, FaCircleCheck, FaMapLocationDot, FaWifi, FaWallet, 
  FaShop, FaUsersGear, FaChartPie, FaApple, FaGooglePlay, 
  FaEnvelope, FaPhone, FaLocationDot, FaTwitter, FaLinkedin, 
  FaFacebook, FaArrowDown, FaCloudSun
} from "react-icons/fa6";
import PlantAnimation from '../components/PlantAnimation';

const LandingPage = ({ onLogin, onSignup }) => {
  const [scrolled, setScrolled] = useState(false);

  // Navbar Scroll Effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative font-sans text-gray-800 bg-white">
      
      {/* ================= NAVIGATION ================= */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo(0,0)}>
              <div className="bg-agroGreen text-white p-2 rounded-lg transform transition group-hover:rotate-12">
                <FaLeaf className="text-2xl" />
              </div>
              <span className={`font-bold text-2xl tracking-wide transition-colors ${scrolled ? 'text-gray-900' : 'text-white shadow-black drop-shadow-md'}`}>
                El-Meena<span className="text-agroGreen">Farms</span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              {['Home', 'About', 'Modules', 'Contact Us'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.split(' ')[0].toLowerCase()}`} 
                  className={`font-medium text-sm transition relative group ${scrolled ? 'text-gray-700 hover:text-agroGreen' : 'text-white/90 hover:text-white'}`}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-agroGreen transition-all group-hover:w-full"></span>
                </a>
              ))}
              <button 
                onClick={onLogin} 
                className="bg-agroGreen hover:bg-agroDark text-white px-6 py-2.5 rounded-full font-bold transition shadow-lg transform hover:scale-105 hover:shadow-agroGreen/50"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ================= HERO SECTION (ALFALFA THEMED) ================= */}
      <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Image: Lush Alfalfa Field with Blue Sky & Clouds */}
        <div className="absolute inset-0 z-0">
            <img 
                src="https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=1920&auto=format&fit=crop" 
                alt="Lush Alfalfa Field under Blue Sky" 
                className="w-full h-full object-cover"
            />
            {/* Lighter Overlay to let the Sky pop, but keep text readable */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mt-[-50px] fade-in">
          <span className="inline-block py-1.5 px-4 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 font-semibold text-xs mb-6 uppercase tracking-widest animate-pulse">
            Premium Forage & Agro-Tech
          </span>
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 leading-tight drop-shadow-2xl">
            Cultivating <span className="text-agroAccent">Quality</span> <br/>
            Harvesting <span className="text-agroAccent">Success</span>
          </h1>
          <p className="text-lg md:text-2xl text-white mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md font-medium">
            Specializing in high-yield Alfalfa production through precision IoT irrigation and data-driven farm management.
          </p>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-[-150px] left-1/2 transform -translate-x-1/2 animate-bounce">
            <a href="#about" className="text-white opacity-90 hover:opacity-100 transition flex flex-col items-center gap-2">
                <span className="text-xs uppercase tracking-widest font-bold shadow-black drop-shadow-md">Explore Farm</span>
                <FaArrowDown className="text-2xl drop-shadow-md" />
            </a>
          </div>
        </div>
        
        {/* Alfalfa Animation Component */}
        <PlantAnimation />
      </section>

      {/* ================= ABOUT SECTION (VISUAL GRID) ================= */}
      <section id="about" className="py-24 bg-white relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-green-50 skew-x-12 z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Text Content */}
            <div>
              <h2 className="text-agroGreen font-bold uppercase tracking-wide mb-3 text-sm flex items-center gap-2">
                <span className="w-10 h-0.5 bg-agroGreen"></span> System Overview
              </h2>
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Precision Farming for <br/> <span className="text-agroGreen">Superior Alfalfa</span>
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                El-Meena Farms leverages advanced multi-tenant technology to manage vast hectares of Alfalfa clusters. From automated center-pivot irrigation to drone-assisted monitoring, we ensure every bale meets export-quality standards.
              </p>
              
              <div className="space-y-6 mt-8">
                <div className="flex gap-4 items-start">
                    <div className="bg-green-100 p-3 rounded-lg text-agroGreen text-xl"><FaWifi /></div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">IoT & Moisture Control</h4>
                        <p className="text-sm text-gray-500">Automated sensors ensure optimal soil hydration for nutrient-rich forage.</p>
                    </div>
                </div>
                <div className="flex gap-4 items-start">
                    <div className="bg-yellow-100 p-3 rounded-lg text-yellow-600 text-xl"><FaChartPie /></div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg">Yield Forecasting</h4>
                        <p className="text-sm text-gray-500">AI predictions for harvest timing, ensuring maximum protein content.</p>
                    </div>
                </div>
              </div>
            </div>

            {/* Right: Dynamic Image Grid (Masonry) */}
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 transform translate-y-8">
                    {/* Image 1: Green Fields (Pexels) */}
                    <img 
                        src="https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=600" 
                        alt="Green Fields" 
                        className="rounded-2xl shadow-xl hover:shadow-2xl transition hover:scale-105 duration-500 object-cover h-64 w-full"
                    />
                    <div className="bg-agroDark p-6 rounded-2xl shadow-xl text-white">
                        <div className="text-4xl font-bold mb-1">450+</div>
                        <div className="text-sm opacity-80">Hectares Cultivated</div>
                    </div>
                </div>
                <div className="space-y-4">
                     <div className="bg-gray-100 p-6 rounded-2xl shadow-lg flex items-center justify-center h-40">
                         <div className="text-center">
                             <FaLeaf className="text-4xl text-agroGreen mx-auto mb-2" />
                             <span className="font-bold text-gray-700">Export Quality</span>
                         </div>
                     </div>
                    {/* Image 2: Hay Bales (Pexels) */}
                    <img 
                        src="https://images.pexels.com/photos/461960/pexels-photo-461960.jpeg?auto=compress&cs=tinysrgb&w=600" 
                        alt="Alfalfa Bales" 
                        className="rounded-2xl shadow-xl hover:shadow-2xl transition hover:scale-105 duration-500 object-cover h-64 w-full"
                    />
                </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= MODULES SECTION (UPDATED) ================= */}
      <section id="modules" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Core Platform Modules</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive tools covering every aspect of modern agriculture.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
                { icon: <FaMapLocationDot/>, title: 'Cluster Management', desc: 'Precision GPS tracking of Alfalfa hectares, crop health monitoring, and harvest cycles.', color: 'text-green-600', bg: 'bg-green-50', border: 'hover:border-green-500' },
                { icon: <FaCloudSun/>, title: 'Weather & IoT Station', desc: 'Hyper-local climate forecasts combined with real-time soil moisture sensor networks.', color: 'text-blue-600', bg: 'bg-blue-50', border: 'hover:border-blue-500' },
                { icon: <FaWallet/>, title: 'Dynamic Funding', desc: 'Digital wallet for operational grants, asset procurement, and transparent financial tracking.', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'hover:border-yellow-500' },
                { icon: <FaShop/>, title: 'Global Marketplace', desc: 'Direct-to-buyer trading platform for premium Alfalfa bales, Maize, and processed crops.', color: 'text-purple-600', bg: 'bg-purple-50', border: 'hover:border-purple-500' },
                { icon: <FaUsersGear/>, title: 'Staff & Operations', desc: 'Mobile-first task assignment for field officers with offline capability and GPS check-ins.', color: 'text-orange-600', bg: 'bg-orange-50', border: 'hover:border-orange-500' },
                { icon: <FaChartPie/>, title: 'AI Yield Analytics', desc: 'Data-driven yield predictions and ROI analysis to optimize farm productivity.', color: 'text-teal-600', bg: 'bg-teal-50', border: 'hover:border-teal-500' },
            ].map((card, i) => (
                <div key={i} className={`bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent ${card.border} transition duration-300 group`}>
                    <div className={`${card.bg} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${card.color} text-3xl group-hover:scale-110 transition-transform`}>
                        {card.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{card.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MOBILE APP SECTION ================= */}
      <section className="py-24 bg-gradient-to-r from-gray-900 to-agroDark text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-16">
            <div className="md:w-1/2">
              <span className="text-agroAccent font-bold tracking-wider uppercase text-sm mb-2 block">Mobile First</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Farm on the Go</h2>
              <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                The El-Meena mobile app offers offline capability, GPS services, and simplified workflows for field officers and staff. 
                Monitor irrigation status and harvest readiness from anywhere.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center bg-white/10 backdrop-blur rounded-xl px-6 py-3 hover:bg-white/20 transition border border-white/10 w-fit">
                    <FaApple className="text-3xl mr-3" />
                    <div className="text-left">
                        <div className="text-xs text-gray-300">Download on the</div>
                        <div className="text-lg font-bold">App Store</div>
                    </div>
                </button>
                <button className="flex items-center bg-white/10 backdrop-blur rounded-xl px-6 py-3 hover:bg-white/20 transition border border-white/10 w-fit">
                    <FaGooglePlay className="text-2xl mr-3" />
                    <div className="text-left">
                        <div className="text-xs text-gray-300">GET IT ON</div>
                        <div className="text-lg font-bold">Google Play</div>
                    </div>
                </button>
              </div>
            </div>
            
            {/* Phone Mockup with Depth */}
            <div className="md:w-1/2 flex justify-center relative">
                {/* Abstract Blobs behind phone */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-agroGreen rounded-full blur-[100px] opacity-30"></div>
                
                <div className="relative w-72 h-[550px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden transform rotate-[-5deg] hover:rotate-0 transition duration-500">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-xl z-20"></div>
                    <div className="w-full h-full bg-white flex flex-col pt-12">
                        <div className="bg-agroGreen p-6 pb-8 text-white relative overflow-hidden">
                             <div className="absolute top-0 right-0 p-4 opacity-20"><FaLeaf size={80}/></div>
                            <div className="text-sm opacity-90">Good Morning</div>
                            <div className="text-xl font-bold">Field Officer</div>
                        </div>
                        <div className="flex-1 bg-gray-50 p-4 space-y-4">
                            <div className="bg-white p-4 rounded-xl shadow-sm flex items-center justify-between border-l-4 border-yellow-500">
                                <div>
                                    <div className="text-xs text-gray-500">Urgent Task</div>
                                    <div className="font-bold text-sm">Check Cluster B Soil</div>
                                </div>
                                <div className="bg-yellow-100 p-2 rounded-full text-yellow-600"><FaLocationDot/></div>
                            </div>
                            <div className="bg-white p-4 rounded-xl shadow-sm flex items-center justify-between border-l-4 border-blue-500">
                                <div>
                                    <div className="text-xs text-gray-500">Irrigation System</div>
                                    <div className="font-bold text-sm">Running - Pivot 4</div>
                                </div>
                                <div className="bg-blue-100 p-2 rounded-full text-blue-600"><FaWifi/></div>
                            </div>
                            <div className="bg-gray-200 h-32 rounded-xl flex items-center justify-center text-gray-400 text-xs">
                                <FaMapLocationDot size={30} className="mb-2"/>
                                GPS Map Loading...
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                <div className="bg-agroDark p-10 md:w-2/5 text-white flex flex-col justify-between relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Get In Touch</h3>
                        <p className="mb-8 opacity-90 text-sm">Interested in our Alfalfa bales or management platform? Contact us.</p>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="bg-white/10 p-2 rounded-lg"><FaEnvelope /></div>
                                <span className="text-sm">sales@el-meena.farms</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-white/10 p-2 rounded-lg"><FaPhone /></div>
                                <span className="text-sm">+234 800 MEENA AGRO</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-white/10 p-2 rounded-lg"><FaLocationDot /></div>
                                <span className="text-sm">Lagos & Kaduna, Nigeria</span>
                            </div>
                        </div>
                    </div>
                    <div className="mt-10 flex gap-4">
                        <FaTwitter className="text-lg hover:text-agroAccent cursor-pointer transition" />
                        <FaLinkedin className="text-lg hover:text-agroAccent cursor-pointer transition" />
                        <FaFacebook className="text-lg hover:text-agroAccent cursor-pointer transition" />
                    </div>
                </div>
                <div className="p-10 md:w-3/5">
                    <form onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div>
                                <label className="block text-gray-600 text-xs font-bold mb-2 uppercase">First Name</label>
                                <input className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-agroGreen transition" type="text" />
                            </div>
                            <div>
                                <label className="block text-gray-600 text-xs font-bold mb-2 uppercase">Last Name</label>
                                <input className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-agroGreen transition" type="text" />
                            </div>
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-600 text-xs font-bold mb-2 uppercase">Email Address</label>
                            <input className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-agroGreen transition" type="email" />
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-600 text-xs font-bold mb-2 uppercase">Message</label>
                            <textarea className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:border-agroGreen h-32 resize-none transition" placeholder="I am interested in..."></textarea>
                        </div>
                        <button className="w-full bg-agroGreen text-white font-bold py-3 rounded-lg hover:bg-agroDark transition shadow-lg transform active:scale-95">Send Request</button>
                    </form>
                </div>
            </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center gap-2 mb-4">
                        <FaLeaf className="text-agroGreen text-2xl" />
                        <span className="font-bold text-xl text-gray-900">El-Meena<span className="text-agroGreen">Farms</span></span>
                    </div>
                    <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                        Leading the way in sustainable Alfalfa production and smart agricultural technology. 
                        Cultivating the future, one hectare at a time.
                    </p>
                </div>
                <div>
                    <h4 className="text-gray-900 font-bold mb-4">Platform</h4>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li><a href="#" className="hover:text-agroGreen transition">Manager Login</a></li>
                        <li><a href="#" className="hover:text-agroGreen transition">Staff Portal</a></li>
                        <li><a href="#" className="hover:text-agroGreen transition">Marketplace</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-gray-900 font-bold mb-4">Legal</h4>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li><a href="#" className="hover:text-agroGreen transition">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-agroGreen transition">Terms of Service</a></li>
                        <li><a href="#" className="hover:text-agroGreen transition">Cookie Policy</a></li>
                    </ul>
                </div>
            </div>
            <div className="border-t border-gray-100 pt-8 text-center text-xs text-gray-400">
                &copy; 2025 El-Meena Farms. All rights reserved.
            </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;