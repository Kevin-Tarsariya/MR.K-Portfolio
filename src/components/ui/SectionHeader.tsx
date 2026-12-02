"use client";

import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl mb-12 md:mb-16 ${alignment}`} data-gsap="reveal">
      <div
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#303030] bg-[#171717]/80 text-xs font-mono uppercase tracking-[0.2em] text-[#FF9A50] mb-4 ${
          align === "center" ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B24] shadow-[0_0_8px_#FF6B24]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F5F5F5]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
