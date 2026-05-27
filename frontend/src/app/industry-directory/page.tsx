"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, ShieldCheck, Award } from "lucide-react";

const enterpriseData = [
  { companyName: 'Apex Polymers', category: 'Recycling Facility', materials: 'PET, HDPE', ratingScore: 4.9, region: 'Maharashtra', thumbnail: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=400&auto=format&fit=crop' },
  { companyName: 'Sustain India Network', category: 'NGO Collection', materials: 'Mixed Plastics', ratingScore: 4.8, region: 'Delhi NCR', thumbnail: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=400&auto=format&fit=crop' },
  { companyName: 'Western India Scrap', category: 'Wholesale Buyer', materials: 'PVC, LDPE', ratingScore: 4.5, region: 'Gujarat', thumbnail: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=400&auto=format&fit=crop' },
  { companyName: 'Southern EcoPlastics', category: 'Recycling Facility', materials: 'PP, PS', ratingScore: 4.7, region: 'Tamil Nadu', thumbnail: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=400&auto=format&fit=crop' },
];

export default function IndustryDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEnterprises = enterpriseData.filter(enterprise => 
    enterprise.companyName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    enterprise.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <header className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">Partner <span className="text-gradient">Network</span></h1>
          <p className="text-zinc-400 max-w-xl text-lg">Connect with authorized processing plants, aggregators, and environmental NGOs nationwide.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Find by name or location..." 
            className="w-full bg-zinc-900/50 border border-zinc-800 rounded-full py-3 pl-12 pr-4 focus:outline-none focus:border-primary transition-all text-zinc-100 shadow-inner"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredEnterprises.length > 0 ? (
          filteredEnterprises.map((enterprise, index) => (
            <motion.article 
              key={index} 
              initial={{ opacity: 0, y: 30 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: index * 0.15 }} 
              className="bg-black/40 backdrop-blur-md rounded-3xl p-6 border border-zinc-800 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 transition-all flex flex-col sm:flex-row gap-6 cursor-pointer group"
            >
              <figure className="w-full sm:w-36 h-36 rounded-2xl overflow-hidden flex-shrink-0 relative">
                <div className="absolute inset-0 bg-zinc-800">
                  <img src={enterprise.thumbnail} alt={enterprise.companyName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90" />
                </div>
              </figure>
              <div className="flex-grow flex flex-col justify-center">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-xl text-zinc-100 group-hover:text-primary transition-colors">{enterprise.companyName}</h3>
                  <ShieldCheck className="w-6 h-6 text-primary drop-shadow-md" />
                </div>
                <p className="text-sm text-zinc-400 font-medium mb-4">{enterprise.category}</p>
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="flex items-center gap-1.5 text-zinc-300 bg-zinc-800/50 px-2 py-1 rounded-md"><MapPin className="w-4 h-4 text-secondary" /> {enterprise.region}</span>
                  <span className="flex items-center gap-1.5 text-amber-400 bg-amber-400/10 px-2 py-1 rounded-md"><Award className="w-4 h-4" /> {enterprise.ratingScore}</span>
                  <span className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-semibold tracking-wide border border-primary/20">Takes: {enterprise.materials}</span>
                </div>
              </div>
            </motion.article>
          ))
        ) : (
          <div className="col-span-1 md:col-span-2 text-center py-10 text-zinc-500">
            No partners found matching "{searchQuery}"
          </div>
        )}
      </div>
    </section>
  );
}
