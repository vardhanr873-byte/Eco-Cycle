"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Leaf, Menu, X, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Auth logic
    const checkAuth = () => {
      setIsAuthenticated(!!localStorage.getItem('isAuthenticated'));
    };
    checkAuth();
    window.addEventListener('auth-change', checkAuth);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('auth-change', checkAuth);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '/home' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/70 backdrop-blur-xl border-b border-white/10 shadow-2xl py-4' : 'bg-transparent border-b border-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <Link href="/home" className="flex-shrink-0 flex items-center gap-3 group cursor-pointer z-50">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-primary/30 group-hover:bg-primary/30 transition-all duration-300 shadow-[0_0_15px_rgba(0,255,136,0.2)] group-hover:shadow-[0_0_25px_rgba(0,255,136,0.4)] group-hover:scale-105">
                <Leaf className="h-5 w-5 text-primary" />
              </div>
              <span className="font-extrabold text-2xl tracking-tighter text-white">Eco<span className="text-primary">Cycle</span></span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-10">
              <div className="flex items-center space-x-8 bg-white/5 px-8 py-2.5 rounded-full border border-white/10 backdrop-blur-md">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name}
                    href={link.href} 
                    className={`text-sm font-semibold transition-all tracking-wide relative group ${pathname === link.href ? 'text-white' : 'text-white/60 hover:text-white'}`}
                  >
                    {link.name}
                    {pathname === link.href && (
                      <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-primary rounded-full shadow-[0_0_10px_rgba(0,255,136,0.8)]"></span>
                    )}
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary rounded-full transition-all duration-300 group-hover:w-full opacity-0 group-hover:opacity-100 shadow-[0_0_10px_rgba(0,255,136,0.8)]"></span>
                  </Link>
                ))}
              </div>
              
              <div className="flex items-center space-x-5">
                {isAuthenticated ? (
                  <Link href="/dashboard" className="text-sm font-bold text-white/70 hover:text-white transition-colors flex items-center gap-2 group">
                    <LayoutDashboard className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" /> Dashboard
                  </Link>
                ) : (
                  <>
                    <Link href="/" className="text-sm font-bold text-white/70 hover:text-white transition-colors">
                      Sign In
                    </Link>
                    <Link href="/register" className="bg-primary text-black px-6 py-2.5 rounded-full font-bold hover:bg-white hover:text-black transition-all shadow-[0_0_20px_rgba(0,255,136,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] text-sm hover:scale-105">
                      Get Started
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center z-50">
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="text-white p-2 focus:outline-none hover:bg-white/10 rounded-full transition-colors"
                aria-label="Toggle menu"
              >
                <motion.div animate={{ rotate: isOpen ? 90 : 0 }}>
                  {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </motion.div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Sidebar panel */}
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-black/90 backdrop-blur-3xl border-l border-white/10 z-40 md:hidden flex flex-col pt-24 px-8 pb-8 shadow-2xl"
            >
              <div className="flex flex-col space-y-6 flex-grow">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link 
                      href={link.href} 
                      onClick={() => setIsOpen(false)}
                      className={`block text-3xl font-extrabold tracking-tight transition-colors ${pathname === link.href ? 'text-primary' : 'text-white/70 hover:text-white'}`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
                
                <div className="w-full h-px bg-white/10 my-4"></div>
                
                {isAuthenticated && (
                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Link 
                      href="/dashboard" 
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 text-xl font-bold text-white/80 hover:text-white transition-colors py-2"
                    >
                      <LayoutDashboard className="w-6 h-6 text-primary" /> App Dashboard
                    </Link>
                  </motion.div>
                )}
              </div>

              {/* Only show bottom actions if NOT authenticated */}
              {!isAuthenticated && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-auto pt-8 border-t border-white/10 space-y-4"
                >
                  <Link 
                    href="/" 
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center bg-white/5 text-white border border-white/10 px-8 py-4 rounded-full font-bold text-lg w-full hover:bg-white/10 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link 
                    href="/register" 
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center bg-primary text-black px-8 py-4 rounded-full font-bold text-lg w-full shadow-[0_0_20px_rgba(0,255,136,0.3)] hover:scale-105 transition-transform mt-3"
                  >
                    Get Started
                  </Link>
                </motion.div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
