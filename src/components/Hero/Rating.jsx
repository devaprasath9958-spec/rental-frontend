import React from "react";
import { Star } from "lucide-react";

const AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100"
];

export default function Rating() {
  return (
    <div className="flex flex-wrap items-center gap-4 bg-white/5 border border-white/10 backdrop-blur-md px-5 py-3 rounded-2xl w-fit">
      {/* Overlapping Avatar Stack */}
      <div className="flex -space-x-3.5">
        {AVATARS.map((avatarUrl, index) => (
          <img
            key={index}
            src={avatarUrl}
            alt={`Satisfied Customer ${index + 1}`}
            className="w-10 h-10 rounded-full object-cover border-2 border-slate-900 shadow-lg hover:-translate-y-1 transition-transform duration-200 cursor-pointer"
          />
        ))}
        {/* "+ More" indicator */}
        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-amber-500 border-2 border-slate-900 text-xs font-bold text-slate-950 shadow-lg">
          +2k
        </div>
      </div>

      {/* Ratings & Google logo representation */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1">
          <span className="text-amber-400 font-extrabold text-base">4.9</span>
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
            ))}
          </div>
        </div>
        <span className="text-[11px] font-medium tracking-wide text-slate-400">
          Google Rating &bull; <strong className="text-slate-200">1,850+ reviews</strong>
        </span>
      </div>
    </div>
  );
}
