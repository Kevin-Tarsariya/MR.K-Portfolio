"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { threeConfig } from "@/data/threeConfig";
import type { QualityPreset } from "@/types/scene.types";

interface CameraControllerProps {
  quality: QualityPreset;
  reducedMotion?: boolean;
}

export function CameraController({
  quality,
  reducedMotion = false,
}: CameraControllerProps) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(...threeConfig.camera.position));
  const lookAtTarget = useRef(new THREE.Vector3(...threeConfig.camera.lookAt));

  useFrame((state, delta) => {
    const baseZ =
      quality === "mobile"
        ? threeConfig.camera.position[2] + 0.55
        : threeConfig.camera.position[2];

    if (reducedMotion) {
      camera.position.set(
        threeConfig.camera.position[0],
        threeConfig.camera.position[1],
        baseZ
      );
      camera.lookAt(lookAtTarget.current);
      return;
    }

    const strength =
      quality === "mobile"
        ? threeConfig.camera.parallaxStrength * 0.35
        : threeConfig.camera.parallaxStrength;

    const offsetX = THREE.MathUtils.clamp(state.pointer.x * strength, -0.35, 0.35);
    const offsetY = THREE.MathUtils.clamp(
      state.pointer.y * (strength * 0.65),
      -0.22,
      0.22
    );

    targetPos.current.set(
      threeConfig.camera.position[0] + offsetX,
      threeConfig.camera.position[1] + offsetY,
      baseZ
    );

    const lerpFactor = Math.min(1, delta * threeConfig.camera.damping);
    camera.position.lerp(targetPos.current, lerpFactor);
    camera.lookAt(lookAtTarget.current);
  });

  return null;
}
