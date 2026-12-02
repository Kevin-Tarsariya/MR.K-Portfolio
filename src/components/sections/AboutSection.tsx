"use client";

import React from "react";
import { BookOpen, Code2, Compass, Sparkles } from "lucide-react";
import { profileData } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Interactive3DCard } from "@/components/ui/Interactive3DCard";

const traitIcons = {
  code: Code2,
  sparkles: Sparkles,
  book: BookOpen,
  compass: Compass,
};

const highlights = [
  { label: "Projects Built", value: "8+" },
  { label: "Internship", value: "6 Mos" },
  { label: "Specialization", value: "MCA (C.C)" },
  { label: "Focus", value: "MERN & Cloud" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 border-t border-[#303030]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="About Me"
          title="Passionate MERN & Cloud Developer"
          description="Building scalable web applications and exploring cloud infrastructure."
        />

        {/* Two-column Story & Passion */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8" data-gsap="reveal">
          <Interactive3DCard className="rounded-2xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#F5F5F5] mb-3">
              My Story &amp; Background
            </h3>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              {profileData.aboutIntro}
            </p>
          </Interactive3DCard>

          <Interactive3DCard className="rounded-2xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-[#F5F5F5] mb-3">
              What Drives Me
            </h3>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              {profileData.aboutPassion}
            </p>
          </Interactive3DCard>
        </div>

        {/* 4 Highlight Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {highlights.map((item) => (
            <Interactive3DCard
              key={item.label}
              className="rounded-2xl p-5 text-center"
            >
              <div className="font-display text-2xl sm:text-3xl font-bold text-[#FF6B24]">
                {item.value}
              </div>
              <div className="mt-1 text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
                {item.label}
              </div>
            </Interactive3DCard>
          ))}
        </div>

        {/* 4 Mindset Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {profileData.aboutTraits.map((trait) => {
            const Icon = traitIcons[trait.icon];
            return (
              <Interactive3DCard
                key={trait.id}
                className="rounded-2xl p-5"
              >
                <div data-gsap="stagger-card">
                  <div className="w-10 h-10 rounded-xl bg-[#FF6B24]/12 border border-[#FF6B24]/30 flex items-center justify-center text-[#FF6B24] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#F5F5F5]">
                    {trait.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A1AA] leading-relaxed">
                    {trait.description}
                  </p>
                </div>
              </Interactive3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
