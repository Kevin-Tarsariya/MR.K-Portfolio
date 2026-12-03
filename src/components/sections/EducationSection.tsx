"use client";

import React from "react";
import { Briefcase, Calendar, GraduationCap } from "lucide-react";
import { education, experiences } from "@/data/education";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Interactive3DCard } from "@/components/ui/Interactive3DCard";

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-24 sm:py-32 border-t border-[#303030]/60 dimension-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Experience & Education"
          title="Experience & Education"
          description="Hands-on MERN stack internship experience and academic progression."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column: Work Experience Timeline */}
          <div>
            <div className="flex items-center gap-3.5 mb-8">
              <div className="w-11 h-11 rounded-xl bg-[#FF6B24]/15 border border-[#FF6B24]/40 flex items-center justify-center text-[#FF6B24] shadow-[0_0_20px_rgba(255,107,36,0.2)]">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#F5F5F5]">
                  Work Experience
                </h3>
                <p className="text-xs text-[#A1A1AA]">
                  Professional internships &amp; roles
                </p>
              </div>
            </div>

            <div className="relative pl-8">
              <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[#FF6B24] via-[#FF6B24]/40 to-transparent" />

              <div className="space-y-6">
                {experiences.map((exp) => (
                  <div key={exp.id} data-gsap="reveal" className="relative">
                    {/* Glowing Timeline Node */}
                    <div className="absolute -left-8 top-6 w-6 h-6 rounded-full bg-[#101010] border-2 border-[#FF6B24] flex items-center justify-center shadow-[0_0_14px_rgba(255,107,36,0.6)]">
                      <span className="w-2 h-2 rounded-full bg-[#F5F5F5]" />
                    </div>

                    <Interactive3DCard className="rounded-2xl p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#FF6B24]/40 bg-[#FF6B24]/12 text-xs font-mono text-[#FF9A50]">
                          {exp.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1A1AA]">
                          <Calendar className="w-3.5 h-3.5 text-[#FF6B24]" />
                          {exp.date}
                        </span>
                      </div>

                      <h4 className="mt-4 font-display text-xl font-bold text-[#F5F5F5]">
                        {exp.title}
                      </h4>

                      <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                        {exp.description}
                      </p>
                    </Interactive3DCard>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Education Timeline */}
          <div>
            <div className="flex items-center gap-3.5 mb-8">
              <div className="w-11 h-11 rounded-xl bg-[#FF6B24]/15 border border-[#FF6B24]/40 flex items-center justify-center text-[#FF6B24] shadow-[0_0_20px_rgba(255,107,36,0.2)]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#F5F5F5]">
                  Education
                </h3>
                <p className="text-xs text-[#A1A1AA]">
                  Academic background &amp; qualifications
                </p>
              </div>
            </div>

            <div className="relative pl-8">
              <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[#FF6B24] via-[#FF6B24]/40 to-transparent" />

              <div className="space-y-6">
                {education.map((entry) => (
                  <div key={entry.id} data-gsap="reveal" className="relative">
                    {/* Glowing Timeline Node */}
                    <div className="absolute -left-8 top-6 w-6 h-6 rounded-full bg-[#101010] border-2 border-[#FF6B24] flex items-center justify-center shadow-[0_0_14px_rgba(255,107,36,0.6)]">
                      <span className="w-2 h-2 rounded-full bg-[#F5F5F5]" />
                    </div>

                    <Interactive3DCard className="rounded-2xl p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#FF6B24]/35 bg-[#FF6B24]/10 text-xs font-mono text-[#FF9A50]">
                          {entry.institution}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A1A1AA]">
                          <Calendar className="w-3.5 h-3.5 text-[#FF6B24]" />
                          {entry.date}
                        </span>
                      </div>

                      <h4 className="mt-4 font-display text-lg sm:text-xl font-bold text-[#F5F5F5]">
                        {entry.degree}
                      </h4>

                      <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                        {entry.description}
                      </p>
                    </Interactive3DCard>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
