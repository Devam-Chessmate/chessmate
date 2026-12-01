"use client";

import React from "react";
import { Calendar, ArrowRight } from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

export default function BlogFloatingDemoCta() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="fixed bottom-24 right-4 sm:right-6 z-40 pointer-events-none">
      <button
        type="button"
        onClick={openDemoModal}
        aria-label="Book a free chess demo class"
        className="pointer-events-auto group flex items-center gap-2.5 sm:gap-3 bg-[#EAB308] text-black border-[3px] sm:border-4 border-black px-3.5 py-2.5 sm:px-5 sm:py-3.5 font-[1000] uppercase tracking-wider text-xs sm:text-sm shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-[#EAB308] hover:shadow-[5px_5px_0px_0px_rgba(234,179,8,1)] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
      >
        <span className="w-7 h-7 sm:w-8 sm:h-8 bg-black text-[#EAB308] group-hover:bg-[#EAB308] group-hover:text-black border-2 border-black flex items-center justify-center shrink-0 transition-colors">
          <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.5} />
        </span>
        <span className="text-left leading-tight">
          <span className="block text-[9px] sm:text-[10px] font-black opacity-80 tracking-widest">
            Learn Chess 1-on-1
          </span>
          <span className="block text-[11px] sm:text-sm font-[1000]">
            Book a Free Demo
          </span>
        </span>
        <ArrowRight
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 group-hover:translate-x-1 transition-transform"
          strokeWidth={3}
        />
      </button>
    </div>
  );
}
