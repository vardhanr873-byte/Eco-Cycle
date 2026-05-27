"use client";

import { motion } from "framer-motion";
import { Leaf, Scan, Layers, Factory, Truck, Cpu, ArrowRight } from "lucide-react";
import Link from "next/link";
import FloatingParticles from "@/components/FloatingParticles";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

export default function Services() {
  const services = [
    {
      icon: Scan,
      title: "AI-Based Waste Detection",
      desc: "Our neural network models identify over 30 types of plastics instantly via smartphone cameras or industrial sensors, estimating purity and market value.",
      color: "from-secondary/20 to-transparent",
      iconColor: "text-secondary"
    },
    {
      icon: Truck,
      title: "Smart Plastic Collection",
      desc: "IoT-enabled smart bins and a decentralized logistics network ensure efficient pickup routing, reducing fuel emissions by 40%.",
      color: "from-primary/20 to-transparent",
      iconColor: "text-primary"
    },
    {
      icon: Layers,
      title: "Automated Segregation",
      desc: "Using hyperspectral imaging and robotic arms, our facilities sort plastics at 5x the speed of traditional methods with 99.9% accuracy.",
      color: "from-accent/20 to-transparent",
      iconColor: "text-accent"
    },
    {
      icon: Factory,
      title: "Eco-Recycling Process",
      desc: "We wash, shred, and extrude plastics using 100% renewable energy, turning waste into high-quality PCR (Post-Consumer Resin) pellets.",
      color: "from-white/10 to-transparent",
      iconColor: "text-white"
    },
    {
      icon: Cpu,
      title: "Industrial Plastic Reuse",
      desc: "Our B2B marketplace connects verified recyclers directly with manufacturers to close the loop on industrial plastic waste.",
      color: "from-secondary/20 to-transparent",
      iconColor: "text-secondary"
    }
  ];

  return (
    <div className="relative min-h-screen overflow-hidden selection:bg-primary selection:text-black bg-background text-foreground pt-32 pb-20">
      <div className="fixed inset-0 z-0 opacity-30">
        <FloatingParticles />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <motion.div 
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card border border-primary/30 text-primary mb-8">
            <Factory className="w-5 h-5" />
            <span className="text-sm font-semibold tracking-wide uppercase">Our Services</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6">
            End-to-End <span className="text-gradient">Circular Solutions.</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/60 max-w-3xl mx-auto">
            From intelligent collection to industrial-grade manufacturing, we provide the infrastructure for a zero-waste world.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-32">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              variants={fadeInUp}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className={`glass-card p-10 rounded-3xl group relative overflow-hidden ${idx === 4 ? 'lg:col-span-2 lg:w-2/3 mx-auto' : ''}`}
            >
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl ${service.color} opacity-50 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000`}></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:bg-white/10 transition-colors">
                  <service.icon className={`w-8 h-8 ${service.iconColor}`} />
                </div>
                <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                <p className="text-white/60 text-lg leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          className="glass-card p-16 rounded-[3rem] text-center relative overflow-hidden border-primary/20"
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true }}
          variants={fadeInUp}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Waste?</h2>
            <p className="text-xl text-white/60 mb-10 max-w-2xl mx-auto">Join thousands of businesses and individuals participating in the EcoCycle ecosystem.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link href="/register" className="bg-primary text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-white transition-all duration-300 shadow-[0_0_30px_rgba(0,255,136,0.3)] flex items-center justify-center gap-3">
                Get Started <ArrowRight className="w-6 h-6" />
              </Link>
              <Link href="/contact" className="glass-card border-white/20 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center">
                Contact Sales
              </Link>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
