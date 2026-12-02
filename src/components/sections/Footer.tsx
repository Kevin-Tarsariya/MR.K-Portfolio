"use client";

import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PersonalLogo } from "@/components/ui/PersonalLogo";
import { navigationItems } from "@/data/navigation";
import { profileData } from "@/data/profile";

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#303030] bg-[#101010]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3">
              <PersonalLogo size="sm" />
              <span className="font-display font-bold text-lg tracking-tight text-[#F5F5F5]">
                {profileData.name}
              </span>
            </div>
            <p className="mt-2.5 text-sm text-[#A1A1AA]">
              {profileData.title} • {profileData.course} @ MIT-ADT
            </p>
          </div>

          <nav aria-label="Footer Quick Navigation" className="flex flex-wrap gap-5">
            {navigationItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-sm text-[#A1A1AA] hover:text-[#FF9A50] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl border border-[#303030] bg-[#171717] text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl border border-[#303030] bg-[#171717] text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Email"
              className="p-2.5 rounded-xl border border-[#303030] bg-[#171717] text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[#303030] bg-[#171717] text-xs font-mono text-[#F5F5F5] hover:border-[#FF6B24] hover:text-[#FF9A50] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#303030]/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>
            © {COPYRIGHT_YEAR} {profileData.name}. All rights reserved.
          </p>
          <p className="font-mono text-[#A1A1AA]/80">
            Built with Next.js, Three.js &amp; React Three Fiber
          </p>
        </div>
      </div>
    </footer>
  );
}
