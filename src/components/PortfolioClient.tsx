"use client";

import React, { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  scrollStoryStages,
  scrollStoryState,
} from "@/lib/scrollStoryState";
import { Navbar } from "@/components/sections/Navbar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/sections/Footer";

const ScrollCharacterExperience = dynamic(
  () =>
    import("@/components/three/ScrollCharacterExperience").then(
      (m) => m.ScrollCharacterExperience
    ),
  { ssr: false }
);

gsap.registerPlugin(ScrollTrigger);

export function PortfolioClient() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    if (prefersReducedMotion) return;

    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!isTouchDevice) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
      });
      (window as Window & { __lenis?: Lenis }).__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      const raf = (time: number) => {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    }

    const ctx = gsap.context(() => {
      // Master scrub timeline driving the 3D character & camera across all 6 stages
      const storyTl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.1,
          onUpdate: (self) => {
            scrollStoryState.progress = self.progress;
          },
        },
      });

      const stages = scrollStoryStages;
      const segmentDuration = 1 / Math.max(1, stages.length - 1);

      for (let i = 1; i < stages.length; i++) {
        const stage = stages[i];
        storyTl.to(
          scrollStoryState.charPos,
          {
            0: stage.charPos[0],
            1: stage.charPos[1],
            2: stage.charPos[2],
            duration: segmentDuration,
            ease: "none",
          },
          (i - 1) * segmentDuration
        );
        storyTl.to(
          scrollStoryState.charRot,
          {
            0: stage.charRot[0],
            1: stage.charRot[1],
            2: stage.charRot[2],
            duration: segmentDuration,
            ease: "none",
          },
          (i - 1) * segmentDuration
        );
        storyTl.to(
          scrollStoryState.camPos,
          {
            0: stage.camPos[0],
            1: stage.camPos[1],
            2: stage.camPos[2],
            duration: segmentDuration,
            ease: "none",
          },
          (i - 1) * segmentDuration
        );
        storyTl.to(
          scrollStoryState.camLookAt,
          {
            0: stage.camLookAt[0],
            1: stage.camLookAt[1],
            2: stage.camLookAt[2],
            duration: segmentDuration,
            ease: "none",
          },
          (i - 1) * segmentDuration
        );
        storyTl.to(
          scrollStoryState,
          {
            charScale: stage.charScale,
            accentIntensity: stage.accentIntensity,
            duration: segmentDuration,
            ease: "none",
          },
          (i - 1) * segmentDuration
        );
      }

      gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      gsap.utils
        .toArray<HTMLElement>('[data-gsap="stagger-card"]')
        .forEach((el, index) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              delay: (index % 3) * 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
    }, containerRef);

    return () => {
      cancelAnimationFrame(rafId);
      delete (window as Window & { __lenis?: Lenis }).__lenis;
      lenis?.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <div
      id="portfolio-scroll-root"
      ref={containerRef}
      className="relative min-h-screen bg-[#101010] text-[#F5F5F5]"
    >
      {/* Custom cursor trail */}
      <CustomCursor />

      {/* Persistent full-viewport 3D stage */}
      <ScrollCharacterExperience />

      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
