"use client";

import { motion } from "framer-motion";
import { ArrowRight, Leaf, ShieldCheck, Factory, Scan, Globe2, LineChart, Banknote, Brain, Play } from "lucide-react";
import Link from "next/link";
import FloatingParticles from "@/components/FloatingParticles";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden selection:bg-primary selection:text-black bg-background text-foreground">
      {/* 3D Background */}
      <div className="fixed inset-0 z-0">
        <FloatingParticles />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background z-10"></div>
      </div>
      
      {/* Hero Section */}
      <section className="relative z-20 min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-20">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card border border-primary/30 text-primary mb-10 shadow-[0_0_30px_rgba(0,255,136,0.15)]"
        >
          <Leaf className="w-5 h-5 animate-pulse" />
          <span className="text-sm font-semibold tracking-wide uppercase">The Future of Circular Economy</span>
        </motion.div>

        <motion.h1
          className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter mb-8 max-w-6xl leading-[1.1]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Turning Plastic Waste <br/> Into a <span className="text-gradient">Greener Future</span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-3xl text-white/60 max-w-3xl mb-14 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          An AI-powered ecosystem designed to make recycling effortless, profitable, and infinitely scalable.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-6 w-full max-w-md sm:max-w-none"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <Link href="/register" className="bg-white text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-primary transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3 shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(0,255,136,0.4)]">
            Recycle Now <ArrowRight className="w-6 h-6" />
          </Link>
          <button className="glass-card px-10 py-5 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3">
            <Play className="w-6 h-6" /> Watch Video
          </button>
        </motion.div>
      </section>

      {/* Bento Grid Features Section */}
      <section className="relative z-20 py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Designed for <span className="text-gradient">Impact.</span></h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto">Everything you need to analyze, trade, and track plastic materials in one seamlessly integrated platform.</p>
        </motion.div>

        <div className="bento-grid">
          {/* Main Large Card */}
          <motion.div 
            className="bento-item col-span-12 lg:col-span-8 glass-card p-10 flex flex-col justify-between group cursor-pointer relative overflow-hidden h-[400px]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] -mr-40 -mt-40 group-hover:bg-secondary/20 transition-all duration-700"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6">
                <Brain className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-3xl font-bold mb-4">Neural Vision Detection</h3>
              <p className="text-white/60 text-lg max-w-md">Instantly identify plastic grades, toxicity levels, and market value with our proprietary AI camera engine. 99.9% accuracy.</p>
            </div>
            <Link href="/ai-scanner" className="relative z-10 flex items-center gap-2 text-secondary font-bold text-lg group-hover:gap-4 transition-all">
              Try Scanner <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Top Right Card */}
          <motion.div 
            className="bento-item col-span-12 md:col-span-6 lg:col-span-4 glass-card p-10 flex flex-col justify-between group cursor-pointer relative overflow-hidden h-[400px]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[80px] -mr-20 -mb-20 group-hover:bg-primary/20 transition-all duration-700"></div>
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                <Globe2 className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Smart Network Map</h3>
              <p className="text-white/60">Locate verified recycling facilities, drop-off points, and active buyers in your immediate vicinity.</p>
            </div>
            <Link href="/map" className="relative z-10 flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all mt-8">
              View Map <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Bottom Left Card */}
          <motion.div 
            className="bento-item col-span-12 md:col-span-6 lg:col-span-4 glass-card p-10 flex flex-col justify-between group cursor-pointer relative overflow-hidden min-h-[350px]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center mb-6">
                <LineChart className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Live Analytics</h3>
              <p className="text-white/60">Track your carbon offset, total material traded, and earn ESG credits.</p>
            </div>
            <Link href="/dashboard" className="relative z-10 flex items-center gap-2 text-accent font-bold group-hover:gap-4 transition-all mt-8">
              View Dashboard <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Bottom Right Large Card */}
          <motion.div 
            className="bento-item col-span-12 lg:col-span-8 glass-card p-10 flex flex-col justify-between group cursor-pointer relative overflow-hidden min-h-[350px]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[100px] group-hover:bg-white/10 transition-all duration-700 pointer-events-none"></div>
            <div className="relative z-10 md:flex items-center gap-10">
              <div className="mb-8 md:mb-0">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-6 border border-white/20">
                  <Factory className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Industrial Marketplace</h3>
                <p className="text-white/60 text-lg">Direct B2B trading for bulk plastics. Bypass middlemen, verify quality via AI, and secure payments.</p>
                <Link href="/marketplace" className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold mt-8 hover:scale-105 transition-all">
                  Enter Market <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              <div className="hidden md:block flex-shrink-0 w-48 h-48 rounded-full border-4 border-dashed border-white/20 animate-[spin_20s_linear_infinite] flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border border-white/30 flex items-center justify-center">
                  <Banknote className="w-12 h-12 text-primary" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Global Impact Stats */}
      <section className="relative z-20 py-32 border-t border-white/10 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center"
          >
            {[
              { label: "Plastics Recovered", value: "8.4M", suffix: "kg" },
              { label: "CO₂ Prevented", value: "14.2M", suffix: "kg" },
              { label: "Verified Facilities", value: "2,400", suffix: "+" },
              { label: "Active Users", value: "125k", suffix: "+" }
            ].map((stat, i) => (
              <motion.div key={i} variants={fadeInUp} className="p-6">
                <div className="text-5xl md:text-6xl font-black text-white mb-2 tracking-tighter">
                  {stat.value}<span className="text-3xl text-primary">{stat.suffix}</span>
                </div>
                <div className="text-white/50 font-bold uppercase tracking-widest text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
