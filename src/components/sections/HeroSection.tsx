"use client";

import React, { useEffect, useState } from "react";
import { ArrowDownRight, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { profileData } from "@/data/profile";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

const TYPEWRITER_ROLES = [
  "MERN Stack Developer",
  "React & Full Stack Engineer",
  "Cloud Computing Enthusiast",
  "Node.js & Backend Specialist",
];

function useTypewriter(roles: string[]) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeoutId: ReturnType<typeof setTimeout>;

    if (!isDeleting && charIndex < currentRole.length) {
      timeoutId = setTimeout(() => setCharIndex((c) => c + 1), 65);
    } else if (!isDeleting && charIndex === currentRole.length) {
      timeoutId = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && charIndex > 0) {
      timeoutId = setTimeout(() => setCharIndex((c) => c - 1), 35);
    } else if (isDeleting && charIndex === 0) {
      timeoutId = setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }, 220);
    }

    return () => clearTimeout(timeoutId);
  }, [charIndex, isDeleting, roleIndex, roles]);

  return roles[roleIndex].slice(0, charIndex);
}

export function HeroSection() {
  const typedRole = useTypewriter(TYPEWRITER_ROLES);

  const scrollToProjects = () => {
    document
      .getElementById("projects")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-[460px] h-[460px] rounded-full bg-[#FF6B24]/10 blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-8 items-center">
          {/* 60% Left Content */}
          <div className="lg:col-span-6 text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#303030] bg-[#171717]/85 backdrop-blur-md text-xs font-mono text-[#FF9A50] mb-6"
          >
            <span className="h-2 w-2 rounded-full bg-[#FF6B24] shadow-[0_0_8px_#FF6B24]" />
            <span>
              {profileData.course} • MIT-ADT
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F5F5F5] leading-[1.08]"
          >
            Hi, I&apos;m{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B24] to-[#FF9A50]">
              {profileData.name}
            </span>
          </motion.h1>

          {/* High-performance Typewriter Role Loop */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="mt-5 h-9 flex items-center font-mono text-lg sm:text-xl text-[#FF9A50]"
            aria-live="polite"
          >
            <span>{typedRole}</span>
            <span className="ml-1 inline-block w-0.5 h-6 bg-[#FF6B24] animate-pulse" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-5 text-base sm:text-lg text-[#A1A1AA] max-w-xl leading-relaxed"
          >
            {profileData.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.26 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium bg-[#FF6B24] text-[#101010] hover:bg-[#FF9A50] transition-all shadow-[0_0_24px_rgba(255,107,36,0.3)] hover:shadow-[0_0_32px_rgba(255,107,36,0.45)] cursor-pointer"
            >
              <span>Explore My Work</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <ResumeButton variant="primary" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kevin Tarsariya GitHub"
              className="p-3 rounded-xl border border-[#303030] bg-[#171717]/80 text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kevin Tarsariya LinkedIn"
              className="p-3 rounded-xl border border-[#303030] bg-[#171717]/80 text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Email Kevin Tarsariya"
              className="p-3 rounded-xl border border-[#303030] bg-[#171717]/80 text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#303030]/80 bg-[#171717]/70 text-xs font-mono text-[#A1A1AA]">
              <MapPin className="w-3.5 h-3.5 text-[#FF6B24]" />
              {profileData.location}
            </span>
          </motion.div>
          </div>

          {/* 40% Right 3D Character Space */}
          <div className="hidden lg:block lg:col-span-4 h-[520px] pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
