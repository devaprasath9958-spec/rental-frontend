import React from "react";

export default function BackgroundImage() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Background Image using Unsplash placeholder */}
      <img
        src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1920"
        alt="Luxury Car Background"
        className="w-full h-full object-cover object-center scale-105 animate-zoom-out"
      />
      {/* Dark Gradient Overlays */}
      {/* Top overlay for navbar readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-slate-950/90 z-10" />
      {/* Radial overlay for premium depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(2,6,23,0.85)_80%)] z-10" />
    </div>
  );
}
