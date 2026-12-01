"use client";

import React from "react";
import { Calendar, Sparkles, ArrowRight } from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

export default function BlogFloatingDemoCta() {
  const { openDemoModal } = useDemoModal();

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-40 pointer-events-none flex justify-end">
      <button
        type="button"
        onClick={openDemoModal}
        aria-label="Book a free chess demo class"
        className="pointer-events-auto group w-full sm:w-auto flex items-center justify-between sm:justify-center gap-3 bg-[#EAB308] text-black border-4 border-black px-5 py-3.5 sm:px-6 sm:py-4 font-[1000] uppercase tracking-wider text-xs sm:text-sm shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-[#EAB308] hover:shadow-[6px_6px_0px_0px_rgba(234,179,8,1)] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
      >
        <span className="flex items-center gap-2.5">
          <span className="w-8 h-8 bg-black text-[#EAB308] group-hover:bg-[#EAB308] group-hover:text-black border-2 border-black flex items-center justify-center shrink-0 transition-colors">
            <Calendar className="w-4 h-4" strokeWidth={2.5} />
          </span>
          <span className="text-left leading-tight">
            <span className="block text-[10px] font-black opacity-80 tracking-widest">
              Learn Chess 1-on-1
            </span>
            <span className="block text-xs sm:text-sm font-[1000]">
              Book a Free Demo
            </span>
          </span>
        </span>
        <span className="flex items-center gap-1 shrink-0">
          <Sparkles className="w-4 h-4 hidden sm:inline" />
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={3} />
        </span>
      </button>
    </div>
  );
}
