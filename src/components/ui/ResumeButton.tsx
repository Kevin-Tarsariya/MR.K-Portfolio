"use client";

import React, { useEffect, useState } from "react";
import { Download, ExternalLink, FileText, X, Info } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { profileData } from "@/data/profile";

interface ResumeButtonProps {
  variant?: "primary" | "ghost" | "nav";
  className?: string;
}

export function ResumeButton({
  variant = "primary",
  className = "",
}: ResumeButtonProps) {
  const [available, setAvailable] = useState<boolean>(profileData.resumeAvailable);
  const [checked, setChecked] = useState(false);
  const [showPlaceholderModal, setShowPlaceholderModal] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/resume-status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.available === "boolean") {
          setAvailable(data.available);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setChecked(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const baseStyles =
    variant === "nav"
      ? "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border border-[#FF6B24]/50 text-[#F5F5F5] hover:bg-[#FF6B24] hover:text-[#101010] transition-colors"
      : variant === "ghost"
        ? "inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium border border-[#303030] bg-[#171717]/80 text-[#F5F5F5] hover:border-[#FF6B24] hover:text-[#FF9A50] transition-all"
        : "inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium border border-[#303030] bg-[#171717] text-[#F5F5F5] hover:border-[#FF6B24] hover:bg-[#1E1E1E] transition-all";

  if (available && variant === "nav") {
    return (
      <a
        href={profileData.resumePath}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseStyles} ${className}`}
      >
        <ExternalLink className="w-4 h-4 text-[#FF6B24]" />
        <span>Resume</span>
      </a>
    );
  }

  if (available) {
    return (
      <a
        href={profileData.resumePath}
        download="Kevin_Tarsariya_Resume.pdf"
        className={`${baseStyles} ${className}`}
      >
        <Download className="w-4 h-4 text-[#FF6B24]" />
        <span>Download Resume</span>
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowPlaceholderModal(true)}
        className={`${baseStyles} ${className}`}
        title={
          checked
            ? "Resume PDF not uploaded yet — click for details"
            : "Checking resume availability"
        }
      >
        <FileText className="w-4 h-4 text-[#FF9A50]" />
        <span>{variant === "nav" ? "Resume" : "Resume (Pending PDF)"}</span>
      </button>

      <AnimatePresence>
        {showPlaceholderModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            onClick={() => setShowPlaceholderModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl border border-[#303030] bg-[#171717] p-6 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-placeholder-title"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#FF6B24]/15 border border-[#FF6B24]/40 text-[#FF6B24]">
                    <Info className="w-5 h-5" />
                  </div>
                  <div>
                    <h3
                      id="resume-placeholder-title"
                      className="font-display text-lg font-semibold text-[#F5F5F5]"
                    >
                      Resume PDF Placeholder
                    </h3>
                    <p className="text-xs text-[#A1A1AA]">
                      Configurable Resume Slot
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPlaceholderModal(false)}
                  className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#303030]/50 transition-colors"
                  aria-label="Close dialog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
                Kevin Tarsariya&apos;s resume PDF has not been added to the
                project yet. Instead of showing a broken download link, this
                placeholder keeps the resume path configurable.
              </p>

              <div className="mt-4 rounded-xl bg-[#101010] border border-[#303030] p-3.5 text-xs font-mono text-[#FF9A50] break-all">
                public{profileData.resumePath}
              </div>

              <p className="mt-3 text-xs text-[#A1A1AA]">
                Once you place the PDF at that path, the button automatically
                switches to a direct download.
              </p>

              <div className="mt-6 flex justify-end gap-3">
                <a
                  href={`mailto:${profileData.email}?subject=Resume%20Request%20-%20Kevin%20Tarsariya`}
                  className="px-4 py-2 rounded-xl text-xs font-medium bg-[#FF6B24] text-[#101010] hover:bg-[#FF9A50] transition-colors"
                >
                  Request via Email
                </a>
                <button
                  type="button"
                  onClick={() => setShowPlaceholderModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium border border-[#303030] text-[#F5F5F5] hover:border-[#FF6B24] transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
