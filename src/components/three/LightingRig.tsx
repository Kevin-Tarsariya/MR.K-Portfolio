"use client";

import React from "react";
import { threeConfig } from "@/data/threeConfig";
import type { QualityPreset } from "@/types/scene.types";

interface LightingRigProps {
  quality: QualityPreset;
}

export function LightingRig({ quality }: LightingRigProps) {
  const { lighting } = threeConfig;
  const isMobile = quality === "mobile";

  return (
    <>
      <ambientLight intensity={lighting.ambientIntensity} color="#d4d4d8" />

      <directionalLight
        position={[3.5, 4.5, 3.2]}
        intensity={lighting.keyLightIntensity}
        color={lighting.keyColor}
      />

      <spotLight
        position={[-2.6, 2.8, -2.5]}
        angle={0.65}
        penumbra={0.8}
        intensity={isMobile ? lighting.rimLightIntensity * 0.75 : lighting.rimLightIntensity * 4.2}
        distance={12}
        color={lighting.rimColor}
      />

      <pointLight
        position={[2.4, 1.4, -1.6]}
        intensity={isMobile ? 2.2 : 3.6}
        distance={9}
        color="#FF9A50"
      />

      <directionalLight
        position={[-3.2, 0.8, 2.5]}
        intensity={lighting.fillLightIntensity}
        color="#93c5fd"
      />

      {!isMobile && (
        <pointLight
          position={[0, -1.2, 1.2]}
          intensity={1.3}
          distance={5}
          color="#FF6B24"
        />
      )}
    </>
  );
}
