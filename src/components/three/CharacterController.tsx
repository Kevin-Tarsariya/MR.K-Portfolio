"use client";

import React, { useRef, useState } from "react";
import * as THREE from "three";
import { threeConfig } from "@/data/threeConfig";
import { CharacterModel } from "./CharacterModel";
import { CharacterAnimation } from "./CharacterAnimation";

interface CharacterControllerProps {
  reducedMotion?: boolean;
}

export function CharacterController({
  reducedMotion = false,
}: CharacterControllerProps) {
  const rootRef = useRef<THREE.Group | null>(null);
  const [mixer, setMixer] = useState<THREE.AnimationMixer | null>(null);

  return (
    <group
      ref={rootRef}
      position={threeConfig.character.position}
      rotation={threeConfig.character.rotation}
      scale={threeConfig.character.scale}
    >
      <CharacterModel onMixerReady={setMixer} />
      <CharacterAnimation
        rootRef={rootRef}
        reducedMotion={reducedMotion}
        mixer={mixer}
      />
    </group>
  );
}
