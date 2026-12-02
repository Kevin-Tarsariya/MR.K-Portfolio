"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { threeConfig } from "@/data/threeConfig";
import type { QualityPreset } from "@/types/scene.types";
import {
  getResponsiveMultiplier,
  scrollStoryState,
} from "@/lib/scrollStoryState";

interface ScrollCameraControllerProps {
  quality: QualityPreset;
  reducedMotion?: boolean;
}

export function ScrollCameraController({
  quality,
  reducedMotion = false,
}: ScrollCameraControllerProps) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(...threeConfig.camera.position));
  const lookAtTarget = useRef(new THREE.Vector3(...threeConfig.camera.lookAt));
  const currentLookAt = useRef(new THREE.Vector3(...threeConfig.camera.lookAt));

  useFrame((state, delta) => {
    const { xScale, zOffset } = getResponsiveMultiplier(quality);

    if (reducedMotion) {
      camera.position.set(
        threeConfig.camera.position[0],
        threeConfig.camera.position[1],
        threeConfig.camera.position[2] + zOffset
      );
      camera.lookAt(lookAtTarget.current);
      return;
    }

    const strength =
      quality === "mobile"
        ? threeConfig.camera.parallaxStrength * 0.25
        : threeConfig.camera.parallaxStrength;

    const offsetX = THREE.MathUtils.clamp(state.pointer.x * strength, -0.32, 0.32);
    const offsetY = THREE.MathUtils.clamp(
      state.pointer.y * (strength * 0.6),
      -0.2,
      0.2
    );

    targetPos.current.set(
      scrollStoryState.camPos[0] * xScale + offsetX,
      scrollStoryState.camPos[1] + offsetY,
      scrollStoryState.camPos[2] + zOffset
    );

    lookAtTarget.current.set(
      scrollStoryState.camLookAt[0] * xScale,
      scrollStoryState.camLookAt[1],
      scrollStoryState.camLookAt[2]
    );

    const damp = Math.min(1, delta * threeConfig.camera.damping);
    camera.position.lerp(targetPos.current, damp);
    currentLookAt.current.lerp(lookAtTarget.current, damp);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}
