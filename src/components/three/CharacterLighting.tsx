"use client";

import React from "react";
import { threeConfig } from "@/data/threeConfig";
import type { QualityPreset } from "@/types/scene.types";

interface CharacterLightingProps {
  quality: QualityPreset;
}

export function CharacterLighting({ quality }: CharacterLightingProps) {
  const { lighting } = threeConfig;
  const isMobile = quality === "mobile";

  return (
    <>
      <ambientLight intensity={lighting.ambientIntensity} color="#d4d4d8" />

      {/* Soft key light preserving facial & skin details */}
      <directionalLight
        position={[2.8, 3.8, 3.6]}
        intensity={lighting.keyLightIntensity}
        color={lighting.keyColor}
      />

      {/* Orange rim light behind character */}
      <spotLight
        position={[-2.6, 2.8, -2.5]}
        angle={0.65}
        penumbra={0.85}
        intensity={
          isMobile
            ? lighting.rimLightIntensity * 0.75
            : lighting.rimLightIntensity * 4.0
        }
        distance={12}
        color={lighting.rimColor}
      />

      {/* Neutral fill light */}
      <directionalLight
        position={[-3.0, 1.0, 2.6]}
        intensity={lighting.fillLightIntensity}
        color="#a5b4fc"
      />

      {/* Subtle warm facial fill */}
      {!isMobile && (
        <pointLight
          position={[0.4, 0.85, 2.2]}
          intensity={0.9}
          distance={5}
          color="#ffe4d6"
        />
      )}
    </>
  );
}
