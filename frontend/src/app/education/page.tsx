"use client";

import { motion } from "framer-motion";
import { BookOpen, MonitorPlay, Download, PlayCircle } from "lucide-react";

const learningModules = [
  { headline: 'Mastering Polymer Types', symbol: BookOpen, format: 'Editorial', duration: '6 min read', banner: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=400&auto=format&fit=crop' },
  { headline: 'Sorting Strategies for Profit', symbol: MonitorPlay, format: 'Webinar', duration: '15 min watch', banner: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?q=80&w=400&auto=format&fit=crop' },
  { headline: 'Global Compliance Manual', symbol: Download, format: 'Document', duration: 'PDF Access', banner: 'https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?q=80&w=400&auto=format&fit=crop' },
];

export default function LearningCenterPage() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <header className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">Insight <span className="text-gradient">Academy</span></h1>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Acquire the skills to classify, segregate, and upcycle waste materials while boosting your revenue potential.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {learningModules.map((module, index) => (
          <motion.article 
            key={index} 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: index * 0.15 }} 
            className="bg-black/40 backdrop-blur-md rounded-3xl overflow-hidden border border-zinc-800 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 transition-all cursor-pointer group"
          >
            <div className="h-52 relative overflow-hidden">
              <div className="absolute inset-0 bg-zinc-900">
                <img src={module.banner} alt={module.headline} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70" />
              </div>
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-lg text-zinc-100 px-3 py-1.5 rounded-full text-xs font-semibold border border-zinc-700 flex items-center gap-1.5 shadow-sm">
                <module.symbol className="w-3.5 h-3.5 text-primary" /> {module.format}
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-xl mb-2 text-zinc-100 group-hover:text-primary transition-colors leading-tight">{module.headline}</h3>
              <p className="text-sm text-zinc-400 mb-5 font-medium">{module.duration}</p>
              <button 
                onClick={() => alert(`Opening module: ${module.headline}`)}
                className="text-primary font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all cursor-pointer"
              >
                Access Content <PlayCircle className="w-4 h-4" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
