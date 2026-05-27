"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, Camera, ScanSearch, CheckCircle, ShieldAlert, BadgeInfo, MapPinned, Store, X, Bell, Users } from "lucide-react";
import Webcam from "react-webcam";

export default function SmartScannerPage() {
  const router = useRouter();
  const [visionStatus, setVisionStatus] = useState<"standby" | "processing" | "completed">("standby");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [showPermissionModal, setShowPermissionModal] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const webcamRef = useRef<Webcam>(null);
  const [analysisData, setAnalysisData] = useState<any>(null);

  const analyzeImage = async (base64Image: string) => {
    setSelectedImage(base64Image);
    setVisionStatus("processing");
    try {
      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64Image })
      });
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      
      // Store data and redirect to negotiation chat
      sessionStorage.setItem('scanAnalysis', JSON.stringify(data));
      sessionStorage.setItem('scanImage', base64Image);
      router.push('/service-chat');

      setAnalysisData(data);
      setVisionStatus("completed");
    } catch (err) {
      console.error(err);
      alert("Analysis failed. Please check backend connection and API key.");
      setVisionStatus("standby");
    }
  };

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      setIsCameraOpen(false);
      analyzeImage(imageSrc);
    }
  }, [webcamRef]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        analyzeImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetAnalysis = () => {
    setVisionStatus("standby");
    setSelectedImage(null);
    setAnalysisData(null);
    setIsCameraOpen(false);
    setCameraError("");
  };

  const handleAcceptPermissions = () => {
    setShowPermissionModal(false);
    setIsCameraOpen(true);
    if ("Notification" in window) {
      Notification.requestPermission();
    }
  };

  return (
    <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4 text-white">Polymer <span className="text-gradient">Vision AI</span></h1>
        <p className="text-zinc-400 max-w-2xl mx-auto text-lg">Automatically detect material composition, ecological footprint, and potential market rate instantly.</p>
      </header>

      <AnimatePresence mode="wait">
        {visionStatus === "standby" && (
          <motion.div
            key="standby"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-3xl mx-auto"
          >
            <div className="bg-black/50 backdrop-blur-md rounded-3xl p-8 border border-zinc-800 text-center shadow-xl">
              
              {!isCameraOpen ? (
                <>
                  <div className="flex flex-col md:flex-row justify-center gap-6 mb-8">
                    <button onClick={() => setShowPermissionModal(true)} className="flex-1 bg-zinc-900/50 border border-primary/30 hover:bg-primary/10 hover:border-primary/70 transition-all p-8 rounded-2xl flex flex-col items-center gap-4 cursor-pointer group shadow-lg">
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Camera className="w-8 h-8 text-primary" />
                      </div>
                      <span className="font-bold text-xl text-zinc-100">Live Camera</span>
                      <span className="text-sm text-zinc-400">Point & detect instantly</span>
                    </button>
                    <label className="flex-1 bg-zinc-900/30 border border-zinc-700 hover:bg-zinc-800 transition-all p-8 rounded-2xl flex flex-col items-center gap-4 cursor-pointer group shadow-lg">
                      <input type="file" className="hidden" accept="image/jpeg, image/png, image/webp" onChange={handleFileUpload} />
                      <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <UploadCloud className="w-8 h-8 text-zinc-300" />
                      </div>
                      <span className="font-bold text-xl text-zinc-100">Upload Media</span>
                      <span className="text-sm text-zinc-400">JPEG/PNG, Max 15MB</span>
                    </label>
                  </div>
                  <p className="text-sm text-zinc-500 font-medium">Capable of identifying PET, HDPE, LDPE, PP, PS, and composite materials.</p>
                </>
              ) : (
                <div className="relative rounded-2xl overflow-hidden bg-black border border-zinc-700 mb-4 aspect-video shadow-2xl">
                  <Webcam
                    audio={false}
                    ref={webcamRef}
                    screenshotFormat="image/jpeg"
                    videoConstraints={{ facingMode: "environment" }}
                    onUserMediaError={() => setCameraError("Camera permission denied or not available.")}
                    className="w-full h-full object-cover"
                  />
                  <button onClick={() => setIsCameraOpen(false)} className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white p-2 rounded-full hover:bg-black/80 transition-colors z-10">
                    <X className="w-6 h-6" />
                  </button>
                  {cameraError ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-900 text-red-400 p-6 text-center">
                      <ShieldAlert className="w-12 h-12 mb-4 text-red-500" />
                      <p className="font-bold">{cameraError}</p>
                      <p className="text-sm mt-2 text-red-300">Please allow camera access in your browser settings to use the live scanner.</p>
                    </div>
                  ) : (
                    <div className="absolute bottom-6 left-0 right-0 flex justify-center z-10">
                      <button onClick={capture} className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border-4 border-white flex items-center justify-center hover:bg-white/40 transition-colors cursor-pointer shadow-2xl group">
                        <div className="w-12 h-12 rounded-full bg-white group-active:scale-90 transition-transform"></div>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {visionStatus === "processing" && (
          <motion.div
            key="processing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-black/80 backdrop-blur-xl rounded-3xl p-8 border border-secondary/40 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px] shadow-2xl shadow-secondary/10">
              <div className="w-64 h-64 bg-zinc-900 rounded-2xl mb-8 relative overflow-hidden border border-zinc-700">
                <div className="absolute inset-0 bg-cover bg-center opacity-40 grayscale" style={{ backgroundImage: `url('${selectedImage || 'https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?q=80&w=600&auto=format&fit=crop'}')` }}></div>
                <motion.div 
                  className="absolute left-0 right-0 h-1.5 bg-secondary shadow-[0_0_25px_rgba(16,185,129,1)]"
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <ScanSearch className="w-12 h-12 text-secondary animate-pulse mb-4 drop-shadow-md" />
              <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary mb-2">Analyzing Material...</h3>
              <p className="text-zinc-400 font-medium">Connecting to Gemini Vision AI</p>
            </div>
          </motion.div>
        )}

        {visionStatus === "completed" && analysisData && (
          <motion.div
            key="completed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-black/60 backdrop-blur-md p-6 rounded-3xl border border-secondary/40 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-secondary"></div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-3xl font-extrabold mb-1 text-zinc-100">{analysisData.materialType || "Unknown"}</h2>
                    <p className="text-zinc-400 text-sm font-medium">{analysisData.fullName || "Material"}</p>
                  </div>
                  <div className="bg-secondary/20 text-secondary px-3 py-1.5 rounded-lg text-sm font-bold border border-secondary/30">
                    {analysisData.confidence || "N/A"} Confidence
                  </div>
                </div>
                
                <figure className="w-full aspect-square bg-zinc-900 rounded-2xl mb-6 relative overflow-hidden border border-zinc-800">
                   <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${selectedImage || 'https://images.unsplash.com/photo-1595278069441-2cf29f8005a4?q=80&w=600&auto=format&fit=crop'}')` }}></div>
                   <div className="absolute top-3 right-3 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-black font-extrabold text-2xl shadow-xl">
                     {analysisData.classificationId || "?"}
                   </div>
                </figure>

                <button onClick={resetAnalysis} className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border border-zinc-600 py-3.5 rounded-xl font-bold transition-colors cursor-pointer">
                  Scan Another Material
                </button>
              </div>

              <div className="bg-black/60 backdrop-blur-md p-6 rounded-3xl border border-zinc-800">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-zinc-100"><MapPinned className="w-5 h-5 text-primary" /> Regional Economy</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-end border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400 font-medium">Average Bid</span>
                    <span className="text-xl font-extrabold text-gradient">{analysisData.averageBid || "N/A"}</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400 font-medium">Market Pulse</span>
                    <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-1 rounded-md">{analysisData.marketPulse || "Stable"}</span>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-zinc-400 font-medium">Weekly Shift</span>
                    <span className="text-secondary font-bold flex items-center gap-1">{analysisData.weeklyShift || "0%"}</span>
                  </div>
                </div>
                <button 
                  onClick={() => router.push('/marketplace')}
                  className="w-full mt-6 bg-secondary text-black py-3.5 rounded-xl font-extrabold hover:bg-secondary/90 transition-all shadow-lg shadow-secondary/20 cursor-pointer"
                >
                  List for Sale
                </button>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-black/60 backdrop-blur-md p-8 rounded-3xl border border-zinc-800">
                <h3 className="text-2xl font-extrabold mb-6 flex items-center gap-2 text-zinc-100">
                  <BadgeInfo className="w-6 h-6 text-secondary" /> Chemical Profile
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1 font-semibold">Specific Gravity</p>
                    <p className="font-extrabold text-lg text-zinc-200">{analysisData.specificGravity || "N/A"}</p>
                  </div>
                  <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1 font-semibold">Thermal Tolerance</p>
                    <p className="font-extrabold text-lg text-zinc-200">{analysisData.thermalTolerance || "N/A"}</p>
                  </div>
                  <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1 font-semibold">Reusability</p>
                    <p className="font-extrabold text-lg text-secondary">{analysisData.reusability || "N/A"}</p>
                  </div>
                  <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1 font-semibold">Hazard Rating</p>
                    <p className="font-extrabold text-lg text-emerald-500">{analysisData.hazardRating || "N/A"}</p>
                  </div>
                  <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800/50 md:col-span-2">
                    <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1 font-semibold">Typical Usage</p>
                    <p className="font-extrabold text-lg text-zinc-200">{analysisData.typicalUsage || "N/A"}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-black/60 backdrop-blur-md p-6 rounded-3xl border border-zinc-800">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-zinc-100"><CheckCircle className="w-5 h-5 text-secondary" /> Lifecycle Output</h3>
                  <ul className="space-y-3">
                    {analysisData.lifecycleOutputs?.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-zinc-300 font-medium">
                        <div className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0"></div> 
                        <span>{item}</span>
                      </li>
                    )) || <li className="text-zinc-500">No data available</li>}
                  </ul>
                </div>

                <div className="bg-amber-950/20 backdrop-blur-md p-6 rounded-3xl border border-amber-500/30">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-amber-500"><ShieldAlert className="w-5 h-5" /> Handling Protocol</h3>
                  <p className="text-sm text-amber-200/80 leading-relaxed font-medium">
                    {analysisData.handlingProtocol || "No specific handling protocol provided."}
                  </p>
                </div>
              </div>

              <div className="bg-black/60 backdrop-blur-md p-6 rounded-3xl border border-zinc-800">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-lg flex items-center gap-2 text-zinc-100"><Store className="w-5 h-5 text-primary" /> Active Bidders</h3>
                  <span onClick={() => router.push('/map')} className="text-sm text-secondary font-semibold cursor-pointer hover:underline">Open GeoLocator</span>
                </div>
                <div className="space-y-4">
                  {[
                    { entity: "Nexus Recyclables", dist: "3.2 km", bid: "₹52/kg", rep: "4.9" },
                    { entity: "Alpha Processors", dist: "6.5 km", bid: "₹48/kg", rep: "4.8" },
                  ].map((buyer, i) => (
                    <div key={i} className="flex justify-between items-center p-4 bg-zinc-900/40 rounded-xl border border-zinc-800 hover:border-zinc-600 transition-all cursor-pointer">
                      <div>
                        <div className="font-extrabold text-zinc-200">{buyer.entity}</div>
                        <div className="text-sm text-zinc-500 font-medium">⭐ {buyer.rep} • {buyer.dist} away</div>
                      </div>
                      <div className="text-right">
                        <div className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">{buyer.bid}</div>
                        <div className="text-xs text-secondary font-bold uppercase tracking-wider">Acquiring</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Permission Modal */}
      <AnimatePresence>
        {showPermissionModal && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.9, y: 20 }}
              className="bg-zinc-900 border border-zinc-700 rounded-3xl p-8 max-w-md w-full shadow-[0_0_50px_rgba(0,0,0,0.8)]"
            >
              <h2 className="text-2xl font-extrabold text-white mb-2">App Permissions</h2>
              <p className="text-zinc-400 mb-6 text-sm">EcoCycle needs the following permissions to provide the ultimate AI recycling experience:</p>
              
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-4 bg-black/40 p-4 rounded-xl border border-zinc-800">
                  <Camera className="w-6 h-6 text-primary" />
                  <div>
                    <div className="font-bold text-zinc-200">Camera Access</div>
                    <div className="text-xs text-zinc-500">Required to scan and analyze plastic waste</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-black/40 p-4 rounded-xl border border-zinc-800">
                  <Bell className="w-6 h-6 text-secondary" />
                  <div>
                    <div className="font-bold text-zinc-200">Notifications</div>
                    <div className="text-xs text-zinc-500">Get alerts for local market price shifts</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-black/40 p-4 rounded-xl border border-zinc-800">
                  <Users className="w-6 h-6 text-blue-400" />
                  <div>
                    <div className="font-bold text-zinc-200">Contacts</div>
                    <div className="text-xs text-zinc-500">Connect with nearby recycling partners</div>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button onClick={() => setShowPermissionModal(false)} className="flex-1 py-3.5 rounded-xl font-bold text-zinc-400 bg-zinc-800 hover:bg-zinc-700 transition-colors cursor-pointer">
                  Deny
                </button>
                <button onClick={handleAcceptPermissions} className="flex-1 py-3.5 rounded-xl font-extrabold text-black bg-primary hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(0,255,136,0.3)] hover:shadow-[0_0_30px_rgba(0,255,136,0.5)] cursor-pointer hover:scale-105">
                  Allow All
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
