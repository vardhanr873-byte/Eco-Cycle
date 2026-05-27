"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Building2, Truck, Navigation, Award } from "lucide-react";

const geoLocations = [
  { id: 101, category: 'facility', label: 'Alpha Processors', distance: '3.2 km', pricing: '₹48/kg PET', coords: { top: '35%', left: '40%' } },
  { id: 102, category: 'logistics', label: 'Green Route Transits', distance: '6.5 km', pricing: '₹42/kg Mixed', coords: { top: '55%', left: '60%' } },
  { id: 103, category: 'facility', label: 'Nexus Recyclables', distance: '15 km', pricing: '₹52/kg HDPE', coords: { top: '25%', left: '80%' } },
  { id: 104, category: 'dropoff', label: 'Urban Depot', distance: '2.1 km', pricing: 'Credits Only', coords: { top: '65%', left: '30%' } },
];

export default function SmartNetworkMap() {
  const [selectedNode, setSelectedNode] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredNodes = geoLocations.filter(node => 
    node.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen flex flex-col">
      <header className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">Geo<span className="text-gradient">Locator</span></h1>
          <p className="text-zinc-400 max-w-xl text-lg">Discover active processing units, logistics partners, and material drop zones.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search region or facility..." 
            className="w-full bg-zinc-900/60 border border-zinc-800 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-secondary transition-all text-zinc-100 shadow-inner"
          />
        </div>
      </header>

      <section className="flex-grow flex flex-col lg:flex-row gap-8 lg:h-[650px]">
        {/* Interactive Map Canvas */}
        <div className="lg:flex-grow bg-black/50 backdrop-blur-md rounded-3xl border border-zinc-800 relative overflow-hidden group min-h-[450px] shadow-2xl">
          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'40\\' height=\\'40\\' viewBox=\\'0 0 40 40\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cpath d=\\'M0 0h40v40H0V0zm20 20h20v20H20V20zM0 20h20v20H0V20z\\' fill=\\'%2310B981\\' fill-opacity=\\'1\\' fill-rule=\\'evenodd\\'/%3E%3C/svg%3E')" }}></div>
          
          <div className="absolute top-6 right-6 flex flex-col gap-3 z-10">
            <button className="w-12 h-12 bg-zinc-900/80 backdrop-blur-lg rounded-full flex items-center justify-center hover:bg-secondary/20 border border-zinc-700 transition-all cursor-pointer shadow-lg">
              <Navigation className="w-6 h-6 text-zinc-300" />
            </button>
          </div>

          {/* Map Nodes */}
          {filteredNodes.map(node => (
            <motion.div 
              key={node.id}
              className="absolute cursor-pointer"
              style={node.coords}
              whileHover={{ scale: 1.15 }}
              onClick={() => setSelectedNode(node.id)}
            >
              <div className="relative">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all ${node.id === selectedNode ? 'bg-secondary animate-pulse scale-110' : 'bg-zinc-900 border-2 border-secondary/50 hover:border-secondary'}`}>
                  {node.category === 'facility' ? <Building2 className={`w-6 h-6 ${node.id === selectedNode ? 'text-black' : 'text-secondary'}`} /> : 
                   node.category === 'logistics' ? <Truck className={`w-6 h-6 ${node.id === selectedNode ? 'text-black' : 'text-secondary'}`} /> : 
                   <MapPin className={`w-6 h-6 ${node.id === selectedNode ? 'text-black' : 'text-secondary'}`} />}
                </div>
                {node.id === selectedNode && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-16 left-1/2 -translate-x-1/2 bg-zinc-900/95 backdrop-blur-2xl border border-zinc-700 p-4 rounded-2xl w-56 z-20 shadow-2xl"
                  >
                    <div className="font-bold text-base text-zinc-100 truncate mb-1">{node.label}</div>
                    <div className="text-sm text-secondary font-semibold">{node.pricing}</div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Directory Sidebar */}
        <aside className="lg:w-[400px] flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
          {filteredNodes.map(node => (
            <div 
              key={node.id} 
              onClick={() => setSelectedNode(node.id)}
              className={`bg-zinc-900/40 p-6 rounded-2xl border transition-all cursor-pointer backdrop-blur-sm ${node.id === selectedNode ? 'border-secondary bg-secondary/10 shadow-lg shadow-secondary/5' : 'border-zinc-800 hover:border-zinc-600'}`}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-zinc-100 flex items-center gap-2 text-lg">
                   {node.category === 'facility' ? <Building2 className="w-5 h-5 text-secondary" /> : <MapPin className="w-5 h-5 text-primary" />}
                   {node.label}
                </h3>
                <div className="flex items-center gap-1.5 text-sm text-amber-400 bg-amber-400/10 px-2 py-1 rounded-md">
                  <Award className="w-4 h-4" /> 4.9
                </div>
              </div>
              <p className="text-sm text-zinc-400 mb-4">{node.distance} radius • Active</p>
              <div className="flex justify-between items-end border-t border-zinc-800 pt-4">
                <div>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Market Value</div>
                  <div className="font-extrabold text-secondary text-lg">{node.pricing}</div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); alert(`Routing to ${node.label}...`); }}
                  className="bg-zinc-800 hover:bg-secondary text-zinc-300 hover:text-black text-sm px-4 py-2 rounded-xl font-bold transition-all cursor-pointer"
                >
                  Route
                </button>
              </div>
            </div>
          ))}
        </aside>
      </section>
    </main>
  );
}
