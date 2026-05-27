"use client";

import { motion } from "framer-motion";
import { Leaf, Target, Globe2, Recycle, Users, ArrowRight } from "lucide-react";
import Link from "next/link";
import FloatingParticles from "@/components/FloatingParticles";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

export default function About() {
  return (
    <div className="relative min-h-screen overflow-hidden selection:bg-primary selection:text-black bg-background text-foreground pt-32 pb-20">
      <div className="fixed inset-0 z-0 opacity-50">
        <FloatingParticles />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div 
          className="text-center mb-32"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card border border-primary/30 text-primary mb-8">
            <Leaf className="w-5 h-5" />
            <span className="text-sm font-semibold tracking-wide uppercase">Our Mission</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">
            Redefining <span className="text-gradient">Sustainability.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto">
            We are EcoCycle Plastics. A team of engineers, environmentalists, and innovators dedicated to eliminating plastic waste through AI and circular economics.
          </p>
        </motion.div>

        {/* Sustainability Goals */}
        <div className="grid md:grid-cols-3 gap-8 mb-40">
          {[
            { icon: Target, title: "Zero Waste to Landfill", desc: "Our ultimate goal is to completely divert industrial plastic waste from landfills by 2030." },
            { icon: Globe2, title: "Global Traceability", desc: "Every kg of plastic tracked on our blockchain-verified ledger, ensuring true ESG compliance." },
            { icon: Recycle, title: "Infinite Loop", desc: "Transforming single-use plastics into high-grade raw materials for endless reuse." }
          ].map((goal, idx) => (
            <motion.div 
              key={idx}
              variants={fadeInUp}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="glass-card p-10 rounded-3xl group hover:border-primary/50 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                <goal.icon className="w-8 h-8 text-white group-hover:text-primary transition-colors" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{goal.title}</h3>
              <p className="text-white/60 leading-relaxed">{goal.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <motion.div 
          className="mb-40 relative"
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">The EcoCycle <span className="text-gradient">Process</span></h2>
            <p className="text-xl text-white/50 max-w-2xl mx-auto">How we turn post-consumer waste into industrial-grade wealth.</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {[
              { year: "Step 1", title: "AI Collection", desc: "Smart bins and mobile apps use neural networks to instantly grade and value deposited plastics." },
              { year: "Step 2", title: "Smart Segregation", desc: "Robotic facilities separate polymers with 99.9% accuracy using hyperspectral imaging." },
              { year: "Step 3", title: "Eco-Processing", desc: "Clean, renewable-energy powered washing and shredding creates pure plastic flakes." },
              { year: "Step 4", title: "Marketplace Trading", desc: "Manufacturers buy verified recycled materials directly through our B2B platform." }
            ].map((step, idx) => (
              <div key={idx} className="flex gap-8 mb-12 relative group">
                {idx !== 3 && <div className="absolute left-8 top-16 bottom-[-3rem] w-px bg-gradient-to-b from-primary/50 to-transparent"></div>}
                <div className="w-16 h-16 rounded-full bg-background border-2 border-primary flex items-center justify-center flex-shrink-0 z-10 shadow-[0_0_20px_rgba(0,255,136,0.2)] group-hover:scale-110 transition-transform">
                  <span className="font-bold text-primary">{idx + 1}</span>
                </div>
                <div className="glass-card p-8 rounded-2xl flex-grow">
                  <h3 className="text-2xl font-bold mb-2 flex items-center gap-4">
                    {step.title} <span className="text-sm font-normal px-3 py-1 bg-white/5 rounded-full text-white/50">{step.year}</span>
                  </h3>
                  <p className="text-white/60">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Led by <span className="text-gradient">Visionaries</span></h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { name: "Elena Rostova", role: "Chief Executive Officer" },
              { name: "Dr. Marcus Chen", role: "Head of AI Research" },
              { name: "Sarah Jenkins", role: "SVP Sustainability" },
              { name: "David Alaba", role: "Chief Operating Officer" }
            ].map((member, idx) => (
              <div key={idx} className="glass-card p-6 rounded-3xl text-center group hover:-translate-y-2 transition-transform duration-500 cursor-pointer">
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20 mb-6 flex items-center justify-center border border-white/10 group-hover:border-primary/50 overflow-hidden">
                  <Users className="w-12 h-12 text-white/30" />
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-primary text-sm font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
