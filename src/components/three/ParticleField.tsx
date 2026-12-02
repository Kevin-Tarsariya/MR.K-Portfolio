"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { threeConfig } from "@/data/threeConfig";
import type { QualityPreset } from "@/types/scene.types";

interface ParticleFieldProps {
  quality: QualityPreset;
  reducedMotion?: boolean;
}

export function ParticleField({
  quality,
  reducedMotion = false,
}: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const count =
    quality === "mobile"
      ? threeConfig.particles.mobileCount
      : quality === "tablet"
        ? threeConfig.particles.tabletCount
        : threeConfig.particles.desktopCount;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const [sx, sy, sz] = threeConfig.particles.spread;

    const orangePrimary = new THREE.Color("#FF6B24");
    const orangeSoft = new THREE.Color("#FF9A50");
    const neutral = new THREE.Color("#A1A1AA");

    for (let i = 0; i < count; i++) {
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const seed3 = Math.sin(i * 39.425) * 43758.5453;
      const r1 = seed1 - Math.floor(seed1);
      const r2 = seed2 - Math.floor(seed2);
      const r3 = seed3 - Math.floor(seed3);

      pos[i * 3] = (r1 - 0.5) * sx;
      pos[i * 3 + 1] = (r2 - 0.45) * sy;
      pos[i * 3 + 2] = (r3 - 0.5) * sz - 1.2;

      const paletteChoice = i % 5;
      const c =
        paletteChoice === 0 || paletteChoice === 1
          ? orangePrimary
          : paletteChoice === 2
            ? orangeSoft
            : neutral;

      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, [count]);

  useFrame((state, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    const t = state.clock.elapsedTime;
    pointsRef.current.rotation.y += delta * 0.03 * threeConfig.particles.speed;
    pointsRef.current.position.y = Math.sin(t * 0.35) * 0.12;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={quality === "mobile" ? 0.045 : 0.036}
        vertexColors
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
