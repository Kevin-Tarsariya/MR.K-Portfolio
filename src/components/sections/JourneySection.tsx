"use client";

import React from "react";
import {
  Box,
  Cloud,
  Cpu,
  FolderKanban,
  Globe,
  Layers,
  Terminal,
} from "lucide-react";
import { journeyMilestones } from "@/data/education";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Interactive3DCard } from "@/components/ui/Interactive3DCard";

const milestoneIcons = {
  terminal: Terminal,
  layers: Layers,
  globe: Globe,
  cpu: Cpu,
  cloud: Cloud,
  folder: FolderKanban,
  puzzle: Cpu,
  box: Box,
};

export function JourneySection() {
  return (
    <section
      id="journey"
      className="relative py-24 sm:py-32 border-t border-[#303030]/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Learning Journey"
          title="My Development Journey"
          description="A student-driven progression from programming fundamentals to full stack MERN architecture, Python, cloud concepts, and interactive 3D web experiences."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {journeyMilestones.map((milestone) => {
            const Icon = milestoneIcons[milestone.icon];
            return (
              <Interactive3DCard
                key={milestone.id}
                className="group rounded-2xl p-6 flex flex-col justify-between"
              >
                <div data-gsap="stagger-card">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="text-xs font-mono text-[#FF9A50]">
                      {milestone.phase}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#101010] border border-[#303030] group-hover:border-[#FF6B24]/60 flex items-center justify-center text-[#FF6B24] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-[#F5F5F5] group-hover:text-[#FF9A50] transition-colors">
                    {milestone.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                    {milestone.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#303030]/70 flex flex-wrap gap-1.5">
                  {milestone.highlights.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded-lg bg-[#101010] border border-[#303030] text-[11px] font-mono text-[#A1A1AA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </Interactive3DCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
