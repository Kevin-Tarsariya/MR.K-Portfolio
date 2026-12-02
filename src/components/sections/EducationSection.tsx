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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* Left Column: Work Experience */}
          <div>
            <h3 className="font-display text-xl font-bold text-[#F5F5F5] mb-6 flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 text-[#FF6B24]" />
              <span>Work Experience</span>
            </h3>

            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} data-gsap="reveal">
                  <Interactive3DCard className="rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#FF6B24]/40 bg-[#FF6B24]/12 text-xs font-mono text-[#FF9A50]">
                          {exp.company}
                        </span>
                        <h4 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#F5F5F5]">
                          {exp.title}
                        </h4>
                      </div>

                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#101010] border border-[#303030] text-xs font-mono text-[#A1A1AA]">
                        <Calendar className="w-3.5 h-3.5 text-[#FF6B24]" />
                        <span>{exp.date}</span>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
                      {exp.description}
                    </p>
                  </Interactive3DCard>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education */}
          <div>
            <h3 className="font-display text-xl font-bold text-[#F5F5F5] mb-6 flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-[#FF6B24]" />
              <span>Education</span>
            </h3>

            <div className="space-y-5">
              {education.map((entry) => (
                <div key={entry.id} data-gsap="reveal">
                  <Interactive3DCard className="rounded-2xl p-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#303030] bg-[#101010] text-xs font-mono text-[#FF9A50]">
                      {entry.date}
                    </span>
                    <h4 className="mt-3 font-display text-lg sm:text-xl font-bold text-[#F5F5F5]">
                      {entry.degree}
                    </h4>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                      {entry.institution}
                    </p>
                    <p className="mt-3 text-sm text-[#A1A1AA] leading-relaxed">
                      {entry.description}
                    </p>
                  </Interactive3DCard>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
