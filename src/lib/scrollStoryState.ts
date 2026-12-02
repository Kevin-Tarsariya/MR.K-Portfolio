import type { QualityPreset } from "@/types/scene.types";

export interface ScrollStoryState {
  progress: number;
  charPos: [number, number, number];
  charRot: [number, number, number];
  charScale: number;
  camPos: [number, number, number];
  camLookAt: [number, number, number];
  accentIntensity: number;
}

export const pointerState = {
  x: 0,
  y: 0,
};

/**
 * Single source of truth for scroll-driven 3D character & camera transforms.
 * Mutated directly by GSAP ScrollTrigger (zero React re-renders) and
 * smoothly interpolated inside R3F's `useFrame`.
 */
export const scrollStoryState: ScrollStoryState = {
  progress: 0,
  charPos: [1.45, -1.35, 0],
  charRot: [0, -0.22, 0],
  charScale: 1.08,
  camPos: [0, 0.35, 4.5],
  camLookAt: [0, 0.15, 0],
  accentIntensity: 1.0,
};

export interface StageKeyframe {
  id: string;
  charPos: [number, number, number];
  charRot: [number, number, number];
  charScale: number;
  camPos: [number, number, number];
  camLookAt: [number, number, number];
  accentIntensity: number;
}

/**
 * 6-stage cinematic scroll sequence:
 * 1. Hero (right side, wide framing)
 * 2. Transition toward center
 * 3. Facial Close-Up (centered face & eyes framed)
 * 4. Upper-Body Orbit (Skills)
 * 5. Zoom-Out & Side Transition (Projects / Education)
 * 6. Final Stage (natural exit / balanced framing at Contact)
 */
export const scrollStoryStages: StageKeyframe[] = [
  {
    id: "hero",
    charPos: [1.45, -1.35, 0],
    charRot: [0, -0.22, 0],
    charScale: 1.08,
    camPos: [0, 0.35, 4.5],
    camLookAt: [0, 0.15, 0],
    accentIntensity: 1.0,
  },
  {
    id: "approach",
    charPos: [0.25, -1.36, 0.1],
    charRot: [0, -0.05, 0],
    charScale: 1.0,
    camPos: [0, 0.58, 3.1],
    camLookAt: [0, 0.48, 0],
    accentIntensity: 1.15,
  },
  {
    id: "face-closeup",
    charPos: [0, -1.38, 0.2],
    charRot: [0, 0.02, 0],
    charScale: 1.02,
    camPos: [0, 0.72, 2.05],
    camLookAt: [0, 0.68, 0],
    accentIntensity: 1.3,
  },
  {
    id: "skills-orbit",
    charPos: [0.95, -1.35, -0.1],
    charRot: [0, -0.35, 0],
    charScale: 0.98,
    camPos: [0.55, 0.48, 3.5],
    camLookAt: [0.15, 0.3, 0],
    accentIntensity: 1.2,
  },
  {
    id: "projects-zoomout",
    charPos: [-1.45, -1.38, -0.5],
    charRot: [0, 0.3, 0],
    charScale: 0.92,
    camPos: [-0.15, 0.4, 4.95],
    camLookAt: [-0.1, 0.15, 0],
    accentIntensity: 1.05,
  },
  {
    id: "final-exit",
    charPos: [-1.65, -1.45, -1.2],
    charRot: [0, 0.18, 0],
    charScale: 0.86,
    camPos: [0, 0.35, 5.1],
    camLookAt: [0, 0.15, 0],
    accentIntensity: 0.95,
  },
];

export function getResponsiveMultiplier(quality: QualityPreset) {
  if (quality === "mobile") {
    return { xScale: 0.22, scaleMult: 0.78, zOffset: 0.65 };
  }
  if (quality === "tablet") {
    return { xScale: 0.65, scaleMult: 0.9, zOffset: 0.3 };
  }
  return { xScale: 1.0, scaleMult: 1.0, zOffset: 0 };
}
