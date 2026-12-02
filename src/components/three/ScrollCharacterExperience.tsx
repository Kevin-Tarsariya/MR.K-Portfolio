"use client";

import React, { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { threeConfig } from "@/data/threeConfig";
import type { QualityPreset } from "@/types/scene.types";
import {
  WebGLErrorBoundary,
  isWebGLAvailable,
} from "@/components/ui/WebGLErrorBoundary";
import { ScrollCameraController } from "./ScrollCameraController";
import { CharacterLighting } from "./CharacterLighting";
import { Environment } from "./Environment";
import { ParticleField } from "./ParticleField";
import { FloatingGeometry } from "./FloatingGeometry";
import { ScrollCharacterController } from "./ScrollCharacterController";
import { SceneLoader } from "./SceneLoader";
import { CharacterFallback } from "./CharacterFallback";

function getInitialQuality(): QualityPreset {
  if (typeof window === "undefined") return "desktop";
  const w = window.innerWidth;
  if (w < 768) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

export function ScrollCharacterExperience() {
  const [webglSupported] = useState(() => isWebGLAvailable());
  const [quality, setQuality] = useState<QualityPreset>(getInitialQuality);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = (e: MediaQueryListEvent) =>
      setReducedMotion(e.matches);
    motionQuery.addEventListener("change", onMotionChange);

    const updateQuality = () => {
      setQuality(getInitialQuality());
    };

    window.addEventListener("resize", updateQuality);

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      window.removeEventListener("resize", updateQuality);
    };
  }, []);

  if (!webglSupported) {
    return (
      <CharacterFallback reason="WebGL is unavailable on this device/browser." />
    );
  }

  const dpr =
    quality === "mobile"
      ? threeConfig.rendering.mobileDpr
      : quality === "tablet"
        ? threeConfig.rendering.tabletDpr
        : threeConfig.rendering.desktopDpr;

  return (
    <WebGLErrorBoundary
      fallback={
        <CharacterFallback reason="3D Canvas encountered a rendering fallback." />
      }
    >
      <div className="fixed inset-0 z-[1] pointer-events-none select-none">
        <Suspense fallback={<SceneLoader />}>
          <Canvas
            dpr={dpr}
            camera={{
              position: threeConfig.camera.position,
              fov: threeConfig.camera.fov,
              near: 0.1,
              far: 50,
            }}
            gl={{
              antialias: quality !== "mobile",
              powerPreference: "high-performance",
              alpha: true,
            }}
          >
            <Environment />
            <CharacterLighting quality={quality} />
            <ScrollCameraController
              quality={quality}
              reducedMotion={reducedMotion}
            />
            <ParticleField quality={quality} reducedMotion={reducedMotion} />
            <FloatingGeometry quality={quality} reducedMotion={reducedMotion} />
            <ScrollCharacterController
              quality={quality}
              reducedMotion={reducedMotion}
            />
          </Canvas>
        </Suspense>
      </div>
    </WebGLErrorBoundary>
  );
}
