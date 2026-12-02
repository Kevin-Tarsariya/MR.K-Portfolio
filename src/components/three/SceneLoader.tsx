"use client";

import React from "react";

export function SceneLoader() {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center bg-[#101010]/60 rounded-2xl border border-[#303030]/60"
      role="status"
      aria-label="Loading 3D Dimension"
    >
      <div className="relative w-14 h-14 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-[#303030]" />
        <div className="absolute inset-0 rounded-full border-2 border-t-[#FF6B24] border-r-[#FF9A50] border-b-transparent border-l-transparent animate-spin" />
        <div className="w-3 h-3 rounded-full bg-[#FF6B24] shadow-[0_0_14px_#FF6B24]" />
      </div>
      <p className="mt-4 text-xs font-mono uppercase tracking-[0.22em] text-[#A1A1AA]">
        Initializing 3D Dimension
      </p>
    </div>
  );
}
