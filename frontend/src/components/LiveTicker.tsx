export default function LiveTicker() {
  return (
    <div className="bg-foreground/5 dark:bg-white/5 border-b border-foreground/10 py-2 overflow-hidden flex whitespace-nowrap z-40 relative mt-20">
      <div className="animate-[marquee_20s_linear_infinite] flex gap-8 min-w-full items-center text-sm font-medium">
        <span className="text-primary flex items-center gap-2">📈 Live Plastic Prices:</span>
        <span>PET: ₹45/kg</span>
        <span>HDPE: ₹55/kg</span>
        <span>PVC: ₹30/kg</span>
        <span>LDPE: ₹60/kg</span>
        <span>PP: ₹50/kg</span>
        <span className="text-secondary ml-4">🔔 Latest: Govt announces 20% subsidy for new recycling plants in Maharashtra.</span>
      </div>
      <div className="animate-[marquee_20s_linear_infinite] flex gap-8 min-w-full items-center text-sm font-medium" aria-hidden="true">
        <span className="text-primary flex items-center gap-2 ml-8">📈 Live Plastic Prices:</span>
        <span>PET: ₹45/kg</span>
        <span>HDPE: ₹55/kg</span>
        <span>PVC: ₹30/kg</span>
        <span>LDPE: ₹60/kg</span>
        <span>PP: ₹50/kg</span>
        <span className="text-secondary ml-4">🔔 Latest: Govt announces 20% subsidy for new recycling plants in Maharashtra.</span>
      </div>
    </div>
  );
}
