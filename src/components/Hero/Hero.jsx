import React from "react";
import { ArrowRight, Play } from "lucide-react";
import BackgroundImage from "./BackgroundImage";
import PromotionBadge from "./PromotionBadge";
import Rating from "./Rating";
import BBCLogo from "./BBCLogo";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-slate-950 text-white select-none">
      {/* 1. Full Viewport Background Image with Overlays */}
      <BackgroundImage />

      {/* 2. Hero Content Container */}
      <div className="relative z-20 flex-grow flex items-center max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-16 md:pb-24">
        <div className="max-w-3xl space-y-6 md:space-y-8">
          {/* Summer Sale Badge */}
          <div className="animate-fade-in-down">
            <PromotionBadge />
          </div>

          {/* Heading with luxurious typography */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight sm:leading-none bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent animate-fade-in-left">
            Premium Car Rental <br />
            in the <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600 bg-clip-text text-transparent">United States</span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed max-w-2xl font-light animate-fade-in-up">
            Indulge in unmatched elegance and power. Discover our elite collection of luxury SUVs, hypercars, and premium sedans tailored for your extraordinary journeys.
          </p>

          {/* Action Buttons with glowing premium styles */}
          <div className="flex flex-wrap items-center gap-4 pt-2 sm:pt-4 animate-fade-in-up [animation-delay:200ms]">
            <a
              href="#cars"
              className="group relative flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-500 text-slate-950 font-bold text-sm rounded-xl tracking-wider uppercase transition-all duration-300 shadow-[0_4px_20px_rgba(245,158,11,0.3)] hover:shadow-[0_8px_30px_rgba(245,158,11,0.5)] transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Explore Fleet</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </a>

            <button
              className="flex items-center justify-center gap-2.5 px-6 py-4 bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 backdrop-blur-md text-white font-semibold text-sm rounded-xl tracking-wider transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span className="flex items-center justify-center w-5 h-5 bg-amber-500 rounded-full text-slate-950">
                <Play className="w-2.5 h-2.5 fill-slate-950 stroke-none ml-0.5" />
              </span>
              <span>Watch Experience</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. Bottom Utility Bar (Ratings and Partner featured logos) */}
      <div className="relative z-20 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent pt-12 pb-8 sm:pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-4">
            {/* Google Ratings and Overlapping Avatars */}
            <div className="animate-fade-in-up [animation-delay:400ms]">
              <Rating />
            </div>

            {/* Featured Publication */}
            <div className="animate-fade-in-up [animation-delay:600ms]">
              <BBCLogo />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}