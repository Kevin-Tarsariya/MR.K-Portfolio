import React from "react";

interface PersonalLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function PersonalLogo({
  size = "md",
  className = "",
}: PersonalLogoProps) {
  const dimensions =
    size === "sm"
      ? "w-8 h-8 text-base"
      : size === "lg"
        ? "w-12 h-12 text-2xl"
        : "w-9 h-9 text-lg";

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-xl bg-[#101010] border border-[#FF6B24]/70 shadow-[0_0_16px_rgba(255,107,36,0.25)] shrink-0 select-none ${dimensions} ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0.5 rounded-[10px] border border-[#FF9A50]/20 pointer-events-none" />
      <span className="font-display font-bold tracking-tight text-[#F5F5F5] leading-none">
        K
      </span>
      <span className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-[#FF6B24]" />
    </div>
  );
}
