"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Filter, ShieldCheck, MapPin, TrendingUp, Sparkles, AlertCircle } from "lucide-react";

const FALLBACK_LISTINGS = [
  { _id: "1", title: "Recycled PET Flakes (Clear)", type: "PET", qty: "5000 kg", location: "Pune, MH", price: "₹48/kg", aiPrice: "₹45/kg", rating: 4.8, verified: true, image: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?q=80&w=400&auto=format&fit=crop" },
  { _id: "2", title: "Industrial HDPE Scrap", type: "HDPE", qty: "2000 kg", location: "Surat, GJ", price: "₹55/kg", aiPrice: "₹58/kg", rating: 4.5, verified: true, image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=400&auto=format&fit=crop" },
  { _id: "3", title: "PVC Pipe Offcuts", type: "PVC", qty: "8500 kg", location: "Chennai, TN", price: "₹32/kg", aiPrice: "₹30/kg", rating: 4.9, verified: true, image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=400&auto=format&fit=crop" },
  { _id: "4", title: "LDPE Packaging Film Bales", type: "LDPE", qty: "12000 kg", location: "Noida, UP", price: "₹62/kg", aiPrice: "₹60/kg", rating: 4.2, verified: false, image: "https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?q=80&w=400&auto=format&fit=crop" },
  { _id: "5", title: "PP Injection Molding Granules", type: "PP", qty: "3000 kg", location: "Bengaluru, KA", price: "₹50/kg", aiPrice: "₹52/kg", rating: 5.0, verified: true, image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?q=80&w=400&auto=format&fit=crop" },
  { _id: "6", title: "Mixed Color PET Bottles Baled", type: "PET", qty: "15000 kg", location: "Hyderabad, TS", price: "₹40/kg", aiPrice: "₹42/kg", rating: 4.6, verified: true, image: "https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?q=80&w=400&auto=format&fit=crop" },
];

export default function Marketplace() {
  const [filter, setFilter] = useState("All");
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/listings");
        if (!res.ok) throw new Error("Failed to fetch");
        const data = await res.json();
        setListings(data.length > 0 ? data : FALLBACK_LISTINGS);
      } catch (err) {
        console.error("Backend not running, using fallback data");
        setListings(FALLBACK_LISTINGS);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

  const filteredListings = filter === "All" ? listings : listings.filter(l => l.type === filter);

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Smart <span className="text-gradient">Marketplace</span></h1>
          <p className="text-foreground/70 max-w-xl text-lg">B2B trading for verified recycled plastics and industrial scrap.</p>
        </div>
        <div className="flex w-full md:w-auto gap-4">
          <div className="relative flex-grow md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/50" />
            <input 
              type="text" 
              placeholder="Search materials..." 
              className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-10 pr-4 focus:outline-none focus:border-primary transition-colors text-white"
            />
          </div>
          <button className="glass-card px-4 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-colors flex items-center gap-2 cursor-pointer">
            <Filter className="w-5 h-5" /> <span className="hidden sm:inline">Filters</span>
          </button>
        </div>
      </div>

      {error && (
         <div className="mb-8 p-4 glass-card border-red-500/50 bg-red-500/10 text-red-200 rounded-xl flex items-center gap-3 text-sm">
           <AlertCircle className="w-5 h-5 flex-shrink-0" />
           <span>Backend server is not running on port 5000 or MongoDB is not connected. Displaying local fallback data. To see live data, start the backend server and ensure MongoDB is running.</span>
         </div>
      )}

      {/* Categories */}
      <div className="flex gap-4 overflow-x-auto pb-4 mb-8 no-scrollbar">
        {["All", "PET", "HDPE", "PVC", "LDPE", "PP"].map((cat) => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full font-medium whitespace-nowrap transition-all cursor-pointer ${filter === cat ? 'bg-primary text-white shadow-lg shadow-primary/25' : 'glass-card border border-white/10 hover:bg-white/5 text-foreground/80'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Listings Grid */}
      {loading ? (
        <div className="flex justify-center py-20">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing, i) => (
            <motion.div 
              key={listing._id || i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 hover:border-primary/50 transition-colors group cursor-pointer flex flex-col"
            >
              <div className="h-48 relative overflow-hidden">
                <div className="absolute inset-0 bg-zinc-800">
                  <img src={listing.image} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" />
                </div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold border border-white/10">
                    {listing.type}
                  </span>
                  {listing.verified && (
                    <span className="bg-primary/90 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-lg">
                      <ShieldCheck className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">{listing.title}</h3>
                </div>
                <div className="flex items-center gap-4 text-sm text-foreground/60 mb-6">
                  <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {listing.location}</span>
                  <span>Qty: {listing.qty}</span>
                </div>
                
                <div className="mt-auto border-t border-white/10 pt-4">
                  <div className="flex justify-between items-end mb-4">
                    <div>
                      <div className="text-2xl font-bold text-gradient">{listing.price}</div>
                      <div className="text-xs text-foreground/60">Asking Price</div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-primary font-medium bg-primary/10 px-2 py-1 rounded">
                        <Sparkles className="w-3 h-3" /> AI Est: {listing.aiPrice}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="flex-1 bg-primary text-white py-2 rounded-xl font-bold hover:bg-primary/90 transition-colors cursor-pointer">
                      Buy Now
                    </button>
                    <button className="flex-1 bg-white/5 border border-white/10 py-2 rounded-xl font-bold hover:bg-white/10 transition-colors cursor-pointer">
                      Place Bid
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
