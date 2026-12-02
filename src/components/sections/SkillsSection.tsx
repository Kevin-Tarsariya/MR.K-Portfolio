"use client";

import React, { useMemo, useState } from "react";
import {
  Atom,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Server,
  Users,
} from "lucide-react";
import { motion } from "framer-motion";
import { skillCategories, skillsData } from "@/data/skills";
import type { SkillCategory } from "@/types/skill.types";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Interactive3DCard } from "@/components/ui/Interactive3DCard";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FaReact: Atom,
  FaNodeJs: Server,
  FaCloud: Cloud,
  FaDatabase: Database,
  FaGitAlt: GitBranch,
  FaUsers: Users,
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>("All");

  const visibleGroups = useMemo(() => {
    if (selectedCategory === "All") return skillsData;
    return skillsData.filter((group) => group.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 border-t border-[#303030]/60 dimension-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Technical Skills"
          title="Technical & Professional Skills"
          description="Full-stack MERN development, cloud computing specialization, databases, developer tooling, and collaboration skills."
        />

        <div
          className="flex flex-wrap justify-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter skills by category"
        >
          {skillCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? "bg-[#FF6B24] text-[#101010] shadow-[0_0_20px_rgba(255,107,36,0.35)]"
                    : "border border-[#303030] bg-[#171717]/80 text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF6B24]/50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleGroups.map((group) => {
            const Icon = iconMap[group.icon] ?? Code2;
            return (
              <motion.div
                key={group.category}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 14 }}
                transition={{ duration: 0.25 }}
              >
                <Interactive3DCard className="group rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden h-full">
                {/* Subtle top gradient bar */}
                <div
                  className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${group.color} opacity-80`}
                />

                <div>
                  <div className="flex items-start justify-between gap-4 pt-1">
                    <div className="w-12 h-12 rounded-xl bg-[#101010] border border-[#303030] group-hover:border-[#FF6B24]/60 flex items-center justify-center text-[#FF6B24] transition-colors shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full border border-[#303030] bg-[#101010] text-[11px] font-mono text-[#A1A1AA]">
                      {group.skills.length} skills
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#F5F5F5] group-hover:text-[#FF9A50] transition-colors">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#A1A1AA]">
                    {group.subtitle}
                  </p>

                  <div className="mt-5 space-y-2.5">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#101010]/85 border border-[#303030]/80 hover:border-[#FF6B24]/40 transition-colors"
                      >
                        <span className="text-sm font-medium text-[#F5F5F5]">
                          {skill.name}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#FF6B24]/12 border border-[#FF6B24]/30 text-[11px] font-mono text-[#FF9A50] shrink-0">
                          {skill.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                </Interactive3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
