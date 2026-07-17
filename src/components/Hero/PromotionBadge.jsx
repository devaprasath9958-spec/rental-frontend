import React from "react";
import { Sparkles } from "lucide-react";

export default function PromotionBadge() {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 backdrop-blur-md text-amber-400 text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(245,158,11,0.15)] hover:bg-amber-500/20 hover:border-amber-500/50 transition-all duration-300 cursor-pointer animate-pulse">
      <Sparkles className="w-4 h-4 text-amber-500 animate-spin" style={{ animationDuration: "3s" }} />
      <span>Summer Sale &bull; 20% Off</span>
    </div>
  );
}
