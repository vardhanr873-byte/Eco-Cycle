"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Phone, Send, ShieldCheck, MapPin, Sparkles, Image as ImageIcon } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ServiceChat() {
  const router = useRouter();
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for session storage data
    const scanDataStr = sessionStorage.getItem('scanAnalysis');
    const scanImage = sessionStorage.getItem('scanImage');
    
    if (!scanDataStr) {
      router.push('/ai-scanner');
      return;
    }

    const analysisData = JSON.parse(scanDataStr);

    // Initial messages setup
    setTimeout(() => {
      setMessages([
        { 
          id: 1, 
          sender: "bot", 
          text: "Hello! I am your dedicated EcoCycle representative. I have received your recent upload." 
        }
      ]);
      
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            id: 2,
            sender: "bot",
            text: `Based on our AI analysis, your material is identified as **${analysisData.materialType || 'Plastic'}** (${analysisData.fullName || 'Unknown Polymer'}).`,
            image: scanImage
          }
        ]);

        setTimeout(() => {
          setMessages(prev => [
            ...prev,
            {
              id: 3,
              sender: "bot",
              text: `The current market rate in your region is **${analysisData.averageBid || '₹45 - ₹55 / kg'}**. We can arrange a pickup today at this price. Would you like to proceed or discuss the quote?`
            }
          ]);
          setIsTyping(false);
        }, 1500);

      }, 1500);

    }, 1000);

  }, [router]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newUserMsg = { id: Date.now(), sender: "user", text: inputValue };
    setMessages(prev => [...prev, newUserMsg]);
    setInputValue("");
    
    setIsTyping(true);

    // Mock bot reply
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: "I understand. Let me check with our regional procurement manager to see if we can adjust the quote slightly based on your volume. Could you confirm roughly how many kilograms you have?"
        }
      ]);
      setIsTyping(false);
    }, 2000);
  };

  return (
    <main className="pt-24 pb-0 h-screen flex flex-col bg-black selection:bg-primary selection:text-black">
      
      {/* Customer Care Banner */}
      <div className="bg-gradient-to-r from-red-900/40 via-red-800/40 to-red-900/40 border-b border-red-500/30 py-3 px-4 relative z-20">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2 text-red-200">
            <Phone className="w-5 h-5 animate-pulse text-red-400" />
            <span className="font-medium text-sm sm:text-base">Need help in local languages? Call Customer Care</span>
          </div>
          <a href="tel:1800-ECO-CYCLE" className="bg-red-500 text-white px-5 py-1.5 rounded-full font-bold text-sm hover:bg-red-600 transition-colors shadow-lg shadow-red-500/20">
            +91 1800-ECO-CYCLE
          </a>
        </div>
      </div>

      <div className="flex-1 flex justify-center max-w-5xl mx-auto w-full p-4 relative z-10 overflow-hidden">
        
        {/* Chat Container */}
        <div className="w-full h-full flex flex-col bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Chat Header */}
          <div className="bg-zinc-900/80 border-b border-zinc-800 p-4 sm:p-6 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary shadow-[0_0_15px_rgba(0,255,136,0.2)]">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-zinc-900 rounded-full"></div>
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">EcoCycle Procurement</h1>
                <p className="text-xs text-primary font-medium flex items-center gap-1">
                  <Sparkles className="w-3 h-3" /> Agent Online
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-zinc-400 bg-zinc-800/50 px-3 py-1.5 rounded-full text-xs font-medium border border-zinc-700/50">
              <MapPin className="w-3 h-3" /> Delhi NCR Region
            </div>
          </div>

          {/* Chat Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scroll-smooth custom-scrollbar">
            {messages.map((msg) => (
              <motion.div 
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 ${
                  msg.sender === 'user' 
                    ? 'bg-primary text-black rounded-br-sm' 
                    : 'bg-zinc-800 border border-zinc-700 text-zinc-100 rounded-bl-sm'
                }`}>
                  
                  {msg.image && (
                    <div className="mb-3 rounded-xl overflow-hidden border border-zinc-600 relative">
                       <img src={msg.image} alt="Scanned Material" className="w-full max-w-sm object-cover" />
                       <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-xs font-bold text-white flex items-center gap-1">
                         <ImageIcon className="w-3 h-3" /> Scanned Upload
                       </div>
                    </div>
                  )}

                  <p className="leading-relaxed whitespace-pre-wrap font-medium">
                    {msg.text.split('**').map((part: string, i: number) => 
                      i % 2 === 1 ? <strong key={i} className={msg.sender === 'user' ? 'font-black' : 'text-primary font-black'}>{part}</strong> : part
                    )}
                  </p>
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="bg-zinc-800 border border-zinc-700 rounded-2xl rounded-bl-sm p-4 flex gap-1.5 items-center h-12">
                  <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Chat Input */}
          <div className="p-4 bg-zinc-900/80 border-t border-zinc-800">
            <form onSubmit={handleSendMessage} className="relative flex items-center">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Negotiate price or ask a question..." 
                className="w-full bg-black border border-zinc-700 focus:border-primary focus:ring-1 focus:ring-primary rounded-full py-4 pl-6 pr-16 text-white placeholder-zinc-500 outline-none transition-all"
              />
              <button 
                type="submit" 
                disabled={!inputValue.trim()}
                className="absolute right-2 bg-primary text-black p-2.5 rounded-full hover:bg-white hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed transition-all"
              >
                <Send className="w-5 h-5 ml-0.5" />
              </button>
            </form>
          </div>

        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
      `}} />
    </main>
  );
}
