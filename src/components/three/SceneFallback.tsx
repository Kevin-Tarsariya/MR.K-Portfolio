"use client";

import React from "react";
import { Cpu, Layers, Sparkles } from "lucide-react";
import { profileData } from "@/data/profile";

interface SceneFallbackProps {
  reason?: string;
}

export function SceneFallback({
  reason = "Interactive 3D view is in lightweight mode",
}: SceneFallbackProps) {
  return (
    <div className="relative w-full h-full min-h-[360px] rounded-3xl border border-[#303030] bg-[#171717]/80 overflow-hidden flex flex-col items-center justify-center p-8 text-center">
      <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#FF6B24]/15 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#FF9A50]/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-sm">
        <div className="w-20 h-20 rounded-2xl border border-[#FF6B24]/40 bg-[#101010] flex items-center justify-center shadow-[0_0_32px_rgba(255,107,36,0.2)] mb-6">
          <Sparkles className="w-9 h-9 text-[#FF6B24]" />
        </div>
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#FF9A50]">
          {profileData.brand}
        </span>
        <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F5]">
          {profileData.name}
        </h3>
        <p className="mt-1 text-sm text-[#A1A1AA]">{profileData.title}</p>

        <div className="mt-6 grid grid-cols-2 gap-3 w-full">
          <div className="rounded-xl border border-[#303030] bg-[#101010]/80 p-3 flex items-center gap-2 text-xs text-[#F5F5F5]">
            <Layers className="w-4 h-4 text-[#FF6B24] shrink-0" />
            <span>MERN Stack</span>
          </div>
          <div className="rounded-xl border border-[#303030] bg-[#101010]/80 p-3 flex items-center gap-2 text-xs text-[#F5F5F5]">
            <Cpu className="w-4 h-4 text-[#FF9A50] shrink-0" />
            <span>Python &amp; Cloud</span>
          </div>
        </div>

        <p className="mt-4 text-[11px] font-mono text-[#A1A1AA]/80">
          {reason}
        </p>
      </div>
    </div>
  );
}
