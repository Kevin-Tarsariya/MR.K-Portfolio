"use client";

import React, { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { QualityPreset } from "@/types/scene.types";
import {
  getResponsiveMultiplier,
  scrollStoryState,
} from "@/lib/scrollStoryState";
import { RealisticAnimeCharacter } from "./RealisticAnimeCharacter";
import { CharacterAnimation } from "./CharacterAnimation";

interface ScrollCharacterControllerProps {
  quality: QualityPreset;
  reducedMotion?: boolean;
}

export function ScrollCharacterController({
  quality,
  reducedMotion = false,
}: ScrollCharacterControllerProps) {
  const rootRef = useRef<THREE.Group | null>(null);
  const [mixer, setMixer] = useState<THREE.AnimationMixer | null>(null);

  useFrame((state, delta) => {
    if (!rootRef.current) return;

    const { xScale, scaleMult } = getResponsiveMultiplier(quality);
    const pointerOffsetX =
      quality === "mobile" ? 0 : THREE.MathUtils.clamp(state.pointer.x * 0.35, -0.4, 0.4);
    const pointerOffsetY =
      quality === "mobile" ? 0 : THREE.MathUtils.clamp(state.pointer.y * 0.14, -0.15, 0.15);

    const targetX = scrollStoryState.charPos[0] * xScale + pointerOffsetX;
    const targetY = scrollStoryState.charPos[1] + pointerOffsetY;
    const targetZ = scrollStoryState.charPos[2];
    const targetScale = scrollStoryState.charScale * scaleMult;

    if (reducedMotion) {
      rootRef.current.position.set(0.75 * xScale, -1.35, 0);
      rootRef.current.rotation.set(0, -0.18, 0);
      rootRef.current.scale.setScalar(scaleMult);
      return;
    }

    const damp = Math.min(1, delta * 4.5);

    rootRef.current.position.x = THREE.MathUtils.lerp(
      rootRef.current.position.x,
      targetX,
      damp
    );
    rootRef.current.position.y = THREE.MathUtils.lerp(
      rootRef.current.position.y,
      targetY,
      damp
    );
    rootRef.current.position.z = THREE.MathUtils.lerp(
      rootRef.current.position.z,
      targetZ,
      damp
    );

    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      scrollStoryState.charRot[0],
      damp
    );
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      scrollStoryState.charRot[1],
      damp
    );
    rootRef.current.rotation.z = THREE.MathUtils.lerp(
      rootRef.current.rotation.z,
      scrollStoryState.charRot[2],
      damp
    );

    const nextScale = THREE.MathUtils.lerp(
      rootRef.current.scale.x,
      targetScale,
      damp
    );
    rootRef.current.scale.setScalar(nextScale);
  });

  return (
    <group
      ref={rootRef}
      position={[1.45, -1.35, 0]}
      rotation={[0, -0.22, 0]}
      scale={1.08}
    >
      <RealisticAnimeCharacter onMixerReady={setMixer} />
      <CharacterAnimation
        rootRef={rootRef}
        reducedMotion={reducedMotion}
        mixer={mixer}
      />
    </group>
  );
}
