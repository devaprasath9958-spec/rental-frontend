import React from "react";

export default function BBCLogo() {
  return (
    <div className="flex items-center gap-3 opacity-60 hover:opacity-100 transition-opacity duration-300">
      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">As featured in</span>
      <div className="flex items-center gap-1.5 font-sans">
        {/* BBC Letter Boxes */}
        <div className="flex gap-0.5">
          <div className="flex items-center justify-center w-5 h-5 bg-white text-slate-950 font-black text-xs rounded-sm">
            B
          </div>
          <div className="flex items-center justify-center w-5 h-5 bg-white text-slate-950 font-black text-xs rounded-sm">
            B
          </div>
          <div className="flex items-center justify-center w-5 h-5 bg-white text-slate-950 font-black text-xs rounded-sm">
            C
          </div>
        </div>
        {/* Travel label */}
        <span className="text-xs font-semibold tracking-[0.25em] text-white pl-1.5">
          TRAVEL
        </span>
      </div>
    </div>
  );
}
