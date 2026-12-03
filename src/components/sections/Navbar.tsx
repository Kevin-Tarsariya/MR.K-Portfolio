"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navigationItems } from "@/data/navigation";
import { profileData } from "@/data/profile";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { PersonalLogo } from "@/components/ui/PersonalLogo";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (currentY < 40) {
        setHidden(false);
      } else {
        const delta = currentY - lastScrollY.current;
        if (delta > 8 && currentY > 80 && !mobileOpen) {
          setHidden(true);
        } else if (delta < -8) {
          setHidden(false);
        }
      }

      lastScrollY.current = currentY;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = navigationItems.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [mobileOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (!target) return;

    const lenis = (
      window as Window & {
        __lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void };
      }
    ).__lenis;

    if (lenis) {
      e.preventDefault();
      lenis.scrollTo(target, { offset: -72 });
    }
  };

  return (
    <motion.header
      initial={{ y: 0, opacity: 1 }}
      animate={{
        y: hidden ? -100 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none"
    >
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? "bg-[#101010]/88 backdrop-blur-xl border border-[#303030] shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "bg-[#101010]/50 backdrop-blur-md border border-[#303030]/60"
        }`}
      >
        <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Square K Logo + Kevin Tarsariya */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "#home")}
            className="flex items-center gap-3 group shrink-0 min-w-0"
          >
            <PersonalLogo size="md" />
            <span className="font-display font-bold text-sm sm:text-base tracking-tight text-[#F5F5F5] group-hover:text-[#FF9A50] transition-colors truncate">
              {profileData.name}
            </span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "text-[#FF9A50]"
                        : "text-[#A1A1AA] hover:text-[#F5F5F5]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 -z-10 rounded-xl bg-[#FF6B24]/12 border border-[#FF6B24]/40"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <ResumeButton variant="nav" />
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded-xl border border-[#303030] bg-[#171717]/80 text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden border-t border-[#303030]"
            >
              <div className="px-4 py-4 flex flex-col gap-1.5">
                {navigationItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        const id = item.href.replace("#", "");
                        const target = document.getElementById(id);
                        setMobileOpen(false);
                        if (target) {
                          const y = Math.max(
                            0,
                            target.getBoundingClientRect().top +
                              window.scrollY -
                              72
                          );
                          window.scrollTo({
                            top: y,
                            behavior: "instant" as ScrollBehavior,
                          });
                          window.dispatchEvent(new Event("scroll"));
                        }
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#FF6B24]/15 text-[#FF9A50] border border-[#FF6B24]/40"
                          : "text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#171717]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                <div className="pt-2 mt-2 border-t border-[#303030] sm:hidden">
                  <ResumeButton
                    variant="nav"
                    className="w-full justify-center py-2.5"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
