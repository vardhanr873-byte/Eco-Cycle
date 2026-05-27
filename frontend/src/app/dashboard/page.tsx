"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, DollarSign, Package, TrendingUp, Award, Settings, LogOut, BarChart3, Users, Plus, Menu, X, ScanSearch, UploadCloud, Camera } from "lucide-react";
import { useRouter } from "next/navigation";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 8000 },
];

export default function Dashboard() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [calcKg, setCalcKg] = useState(100);
  const [calcType, setCalcType] = useState('PET');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const authFlag = localStorage.getItem('isAuthenticated');
    if (!authFlag) {
      router.push('/');
    } else {
      setIsAuthorized(true);
    }
  }, [router]);

  if (!isAuthorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  const getCO2Saved = () => {
    const multiplier = calcType === 'PET' ? 1.5 : calcType === 'HDPE' ? 1.2 : 1.8;
    return (calcKg * multiplier).toFixed(1);
  };

  const getPoints = () => {
    return Math.floor(calcKg * 2.5);
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    window.dispatchEvent(new Event('auth-change'));
    router.push('/');
  };

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto min-h-screen flex gap-6 selection:bg-primary selection:text-black">
      
      {/* Sidebar Overlay for ALL screen sizes */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Collapsible Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-72 z-50 transition-transform duration-300 ease-in-out flex flex-col gap-6 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="glass-card p-6 rounded-none border-r border-white/10 flex-grow flex flex-col h-full bg-black/95 overflow-y-auto">
          
          <div className="flex items-center justify-between gap-4 mb-10 pt-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-2xl shadow-[0_0_20px_rgba(0,255,136,0.2)]">V</div>
              <div>
                <div className="font-bold text-lg">Vardhan</div>
                <div className="text-sm text-primary font-medium">Eco Partner Pro</div>
              </div>
            </div>
            {/* Close Button */}
            <button className="text-white/60 hover:text-white" onClick={() => setIsSidebarOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <nav className="space-y-3 flex-grow">
            {[
              { icon: BarChart3, label: 'Analytics Hub', active: true },
              { icon: Package, label: 'My Inventory' },
              { icon: DollarSign, label: 'Trade History' },
              { icon: Award, label: 'ESG Credits' },
              { icon: Users, label: 'Partner Network' },
            ].map((item, i) => (
              <button key={i} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all cursor-pointer ${item.active ? 'bg-white/10 text-white font-bold border border-white/10 shadow-lg' : 'hover:bg-white/5 text-white/60 hover:text-white'}`}>
                <item.icon className={`w-5 h-5 ${item.active ? 'text-primary' : ''}`} /> {item.label}
              </button>
            ))}
          </nav>

          <div className="pt-8 space-y-3 border-t border-white/10 mt-auto pb-4">
            <button className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-white/5 text-white/60 hover:text-white transition-all cursor-pointer">
              <Settings className="w-5 h-5" /> Settings
            </button>
            <button onClick={handleLogout} className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl hover:bg-red-500/10 text-red-400 hover:text-red-300 transition-all cursor-pointer">
              <LogOut className="w-5 h-5" /> Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow space-y-8 w-full">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 glass-card p-6 sm:p-8 rounded-[2rem] border border-white/10">
          <div className="flex items-center gap-4">
            {/* Hamburger Button always visible */}
            <button 
              className="p-3 bg-white/5 rounded-xl border border-white/10 text-white hover:bg-white/10 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-1">Welcome back, <span className="text-gradient">Vardhan</span></h1>
              <p className="text-white/60 text-sm sm:text-base">Here is your environmental impact and trading overview.</p>
            </div>
          </div>
          <button className="bg-primary text-black px-6 py-3 rounded-full font-bold shadow-[0_0_20px_rgba(0,255,136,0.2)] hover:shadow-[0_0_30px_rgba(0,255,136,0.4)] transition-all cursor-pointer flex items-center gap-2 hover:scale-105 w-full sm:w-auto justify-center">
            <Plus className="w-5 h-5" /> New Listing
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Volume Traded', val: '2,450 kg', icon: Package, trend: '+15%', color: 'text-primary', bg: 'bg-primary/20' },
            { label: 'Revenue Generated', val: '₹1.2M', icon: DollarSign, trend: '+8%', color: 'text-secondary', bg: 'bg-secondary/20' },
            { label: 'Carbon Offset (CO₂)', val: '14.2 Tons', icon: Leaf, trend: '+2.1T', color: 'text-accent', bg: 'bg-accent/20' },
            { label: 'Active ESG Credits', val: '8,450', icon: Award, trend: 'Top 1%', color: 'text-yellow-400', bg: 'bg-yellow-400/20' },
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-6 rounded-3xl border border-white/10 relative overflow-hidden group">
              <div className={`absolute -right-10 -top-10 w-32 h-32 ${stat.bg} rounded-full blur-[40px] group-hover:scale-150 transition-transform duration-500`}></div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1 text-primary text-sm font-bold bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
                    <TrendingUp className="w-3 h-3" /> {stat.trend}
                  </div>
                </div>
                <div className="text-3xl font-black mb-1">{stat.val}</div>
                <div className="text-white/60 font-medium">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Chart Section */}
          <div className="xl:col-span-2 glass-card p-8 rounded-[2rem] border border-white/10">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold">Trading Volume Analytics</h2>
              <select className="bg-white/5 border border-white/10 text-white px-4 py-2 rounded-xl focus:outline-none focus:border-primary">
                <option>Last 6 Months</option>
                <option>This Year</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.5)" tick={{fill: 'rgba(255,255,255,0.5)'}} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(10,10,10,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '1rem', color: '#fff' }}
                    itemStyle={{ color: 'var(--primary)', fontWeight: 'bold' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Interactive Calculator */}
          <div className="glass-card p-8 rounded-[2rem] border border-primary/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
            <h2 className="text-2xl font-bold mb-2 relative z-10">Impact Calculator</h2>
            <p className="text-white/60 text-sm mb-8 relative z-10">Estimate your rewards and carbon offset.</p>
            
            <div className="space-y-6 relative z-10">
              <div>
                <label className="block text-sm font-medium mb-2 text-white/80">Material Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {['PET', 'HDPE', 'PVC'].map(type => (
                    <button 
                      key={type}
                      onClick={() => setCalcType(type)}
                      className={`py-2 rounded-xl text-sm font-bold border transition-all ${calcType === type ? 'bg-primary text-black border-primary' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm font-medium text-white/80">Quantity (kg)</label>
                  <span className="text-primary font-bold">{calcKg} kg</span>
                </div>
                <input 
                  type="range" 
                  min="10" max="1000" 
                  value={calcKg} 
                  onChange={(e) => setCalcKg(Number(e.target.value))}
                  className="w-full accent-primary" 
                />
              </div>

              <div className="pt-6 border-t border-white/10 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-white/60">Estimated Offset</span>
                  <span className="text-xl font-bold text-accent">{getCO2Saved()} kg CO₂</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-white/60">ESG Points</span>
                  <span className="text-xl font-bold text-yellow-400">+{getPoints()} Pts</span>
                </div>
              </div>
              
              <button className="w-full bg-white text-black py-3 rounded-xl font-bold hover:bg-primary transition-colors mt-4">
                Schedule Pickup
              </button>
            </div>
          </div>
        </div>

        {/* AI Analysis Quick Access */}
        <div className="glass-card p-8 rounded-[2rem] border border-secondary/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-transparent pointer-events-none"></div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                <ScanSearch className="w-8 h-8 text-secondary" />
                AI Waste Analyzer
              </h2>
              <p className="text-white/60 mb-6 text-lg">Upload a photo of your plastic waste to instantly identify material type, check recyclability, and calculate market valuation.</p>
              <button onClick={() => router.push('/ai-scanner')} className="bg-secondary text-black px-8 py-4 rounded-xl font-bold hover:bg-secondary/90 transition-colors cursor-pointer flex items-center gap-3 w-max text-lg shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:scale-105">
                <UploadCloud className="w-6 h-6" /> Upload Waste for Analysis
              </button>
            </div>
            <div className="flex-1 w-full flex justify-center md:justify-end">
              <div className="w-full max-w-sm aspect-video bg-black/40 rounded-2xl border border-white/10 flex items-center justify-center flex-col gap-3 relative overflow-hidden group cursor-pointer" onClick={() => router.push('/ai-scanner')}>
                 <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?q=80&w=600&auto=format&fit=crop')] bg-cover bg-center opacity-30 group-hover:scale-105 transition-transform duration-700"></div>
                 <div className="relative z-10 w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center backdrop-blur-sm group-hover:bg-secondary/30 transition-colors">
                   <Camera className="w-8 h-8 text-secondary group-hover:scale-110 transition-transform" />
                 </div>
                 <span className="relative z-10 font-bold text-secondary text-lg">Open Polymer Vision AI</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
