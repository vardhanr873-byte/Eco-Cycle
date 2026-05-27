"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Activity, AlertTriangle } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const data = [
  { name: 'Jan', PET: 42, HDPE: 50, PVC: 30 },
  { name: 'Feb', PET: 43, HDPE: 51, PVC: 31 },
  { name: 'Mar', PET: 41, HDPE: 54, PVC: 31 },
  { name: 'Apr', PET: 45, HDPE: 52, PVC: 29 },
  { name: 'May', PET: 48, HDPE: 55, PVC: 32 },
  { name: 'Jun', PET: 47, HDPE: 58, PVC: 34 },
];

export default function MarketPrices() {
  const [activeTab, setActiveTab] = useState('PET');

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Market <span className="text-gradient">Analytics</span></h1>
          <p className="text-foreground/70 max-w-xl text-lg">Real-time industrial scrap pricing and predictive AI trends.</p>
        </div>
      </div>

      {/* Main Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl border border-white/10">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Historical Trends</h2>
            <div className="flex gap-2 bg-white/5 p-1 rounded-xl">
              {['PET', 'HDPE', 'PVC'].map(mat => (
                <button 
                  key={mat}
                  onClick={() => setActiveTab(mat)}
                  className={`px-4 py-1 rounded-lg text-sm font-bold transition-all cursor-pointer ${activeTab === mat ? 'bg-primary text-white shadow-md shadow-primary/20' : 'hover:bg-white/10 text-foreground/70'}`}
                >
                  {mat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" tickFormatter={(value) => `₹${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#10B981' }}
                />
                <Area type="monotone" dataKey={activeTab} stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side Panel */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-3xl border border-white/10 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
             <h3 className="font-bold text-lg mb-2">Current Rate ({activeTab})</h3>
             <div className="text-4xl font-bold text-gradient mb-4">₹{data[5][activeTab as keyof typeof data[0]]}/kg</div>
             <div className="flex items-center gap-2 text-primary font-bold">
               <TrendingUp className="w-5 h-5" /> +5.2% from last month
             </div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-primary/30 relative overflow-hidden bg-primary/5">
             <h3 className="font-bold text-lg mb-4 flex items-center gap-2"><Activity className="w-5 h-5 text-primary" /> AI Forecast (30d)</h3>
             <p className="text-foreground/80 mb-4">Our predictive models indicate a likely <span className="text-primary font-bold">surge in demand</span> for {activeTab} leading to an estimated price of:</p>
             <div className="text-2xl font-bold">₹{(Number(data[5][activeTab as keyof typeof data[0]]) * 1.08).toFixed(1)}/kg</div>
          </div>

          <div className="glass-card p-6 rounded-3xl border border-yellow-500/20 bg-yellow-500/5">
             <h3 className="font-bold text-lg mb-2 flex items-center gap-2 text-yellow-500"><AlertTriangle className="w-5 h-5" /> Market Alert</h3>
             <p className="text-sm text-foreground/80">Government subsidy on {activeTab} recycling plants ending soon. Anticipate slight market correction in Q3.</p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card rounded-3xl border border-white/10 overflow-hidden">
        <div className="p-6 border-b border-white/10">
          <h2 className="text-xl font-bold">Live Index Rates</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="p-4 font-bold text-foreground/70">Material</th>
                <th className="p-4 font-bold text-foreground/70">Grade</th>
                <th className="p-4 font-bold text-foreground/70">Base Price</th>
                <th className="p-4 font-bold text-foreground/70">24h Change</th>
                <th className="p-4 font-bold text-foreground/70">Demand</th>
              </tr>
            </thead>
            <tbody>
              {[
                { mat: 'PET', grade: 'Clear Flakes', price: '₹48/kg', change: '+1.2%', up: true, demand: 'High' },
                { mat: 'HDPE', grade: 'Industrial', price: '₹55/kg', change: '-0.5%', up: false, demand: 'Medium' },
                { mat: 'PVC', grade: 'Pipe Offcuts', price: '₹32/kg', change: '+0.0%', up: true, demand: 'Low' },
                { mat: 'LDPE', grade: 'Film Bales', price: '₹62/kg', change: '+2.4%', up: true, demand: 'High' },
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4 font-bold">{row.mat}</td>
                  <td className="p-4 text-foreground/80">{row.grade}</td>
                  <td className="p-4 font-bold">{row.price}</td>
                  <td className={`p-4 font-bold flex items-center gap-1 ${row.up ? 'text-primary' : 'text-red-500'}`}>
                    {row.up ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />} {row.change}
                  </td>
                  <td className="p-4"><span className={`px-2 py-1 rounded text-xs font-bold ${row.demand === 'High' ? 'bg-primary/20 text-primary' : 'bg-white/10'}`}>{row.demand}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
