"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { pointerState } from "@/lib/scrollStoryState";

const emptySubscribe = () => () => {};

function getCursorSnapshot() {
  return (
    !window.matchMedia("(pointer: coarse)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getCursorServerSnapshot() {
  return false;
}

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(
    emptySubscribe,
    getCursorSnapshot,
    getCursorServerSnapshot
  );
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      pointerState.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerState.y = -((e.clientY / window.innerHeight) * 2 - 1);
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest(
          "a, button, [role='button'], [role='tab'], input, textarea, article, .cursor-pointer"
        )
      );
      setHovering(isInteractive);
    };

    const onMouseLeave = () => setVisible(false);

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.42;
      ringY += (mouseY - ringY) * 0.42;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      rafId = requestAnimationFrame(animateRing);
    };

    document.addEventListener("pointermove", onMouseMove, {
      capture: true,
      passive: true,
    });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(animateRing);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("pointermove", onMouseMove, {
        capture: true,
      });
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] -ml-1 -mt-1 w-2 h-2 rounded-full bg-[#FF6B24] shadow-[0_0_10px_#FF6B24] transition-opacity duration-150 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9998] -ml-5 -mt-5 w-10 h-10 rounded-full border transition-[border-color,background-color,box-shadow,opacity] duration-150 ${
          visible ? "opacity-100" : "opacity-0"
        } ${
          hovering
            ? "scale-150 border-[#FF6B24] bg-[#FF6B24]/10 shadow-[0_0_20px_rgba(255,107,36,0.35)]"
            : "scale-100 border-[#FF9A50]/50 bg-transparent"
        }`}
      />
    </>
  );
}
