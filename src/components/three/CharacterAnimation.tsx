"use client";

import type { RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { threeConfig } from "@/data/threeConfig";
import { pointerState } from "@/lib/scrollStoryState";

interface CharacterAnimationProps {
  rootRef: RefObject<THREE.Group | null>;
  reducedMotion?: boolean;
  mixer?: THREE.AnimationMixer | null;
}

export function CharacterAnimation({
  rootRef,
  reducedMotion = false,
  mixer = null,
}: CharacterAnimationProps) {
  useFrame((state, delta) => {
    if (mixer) {
      mixer.update(delta);
    }

    if (reducedMotion || !rootRef.current) return;

    const root = rootRef.current;
    const upperBody = root.getObjectByName("upperBody");
    const head = root.getObjectByName("head");
    const leftArm = root.getObjectByName("leftArm");
    const rightArm = root.getObjectByName("rightArm");
    const chestCore = root.getObjectByName("chestCore") as
      | THREE.Mesh
      | undefined;

    const t = state.clock.elapsedTime;
    const {
      breathingSpeed,
      breathingAmplitude,
      headFollowSpeed,
      bodyFollowSpeed,
      maxHeadYaw,
      maxHeadPitch,
      maxBodyYaw,
    } = threeConfig.character;

    if (upperBody) {
      const breath = Math.sin(t * breathingSpeed) * breathingAmplitude;
      upperBody.position.y = 0.85 + breath;
      upperBody.scale.set(
        1 + breath * 0.35,
        1 + breath * 0.15,
        1 + breath * 0.45
      );

      const targetBodyYaw = THREE.MathUtils.clamp(
        pointerState.x * 0.24,
        -maxBodyYaw,
        maxBodyYaw
      );
      const idleSway = Math.sin(t * 0.6) * 0.025;
      upperBody.rotation.y = THREE.MathUtils.lerp(
        upperBody.rotation.y,
        targetBodyYaw + idleSway,
        Math.min(1, delta * bodyFollowSpeed)
      );
    }

    if (head) {
      const idleLookYaw = Math.sin(t * 0.45) * 0.06;
      const idleLookPitch = Math.sin(t * 0.7) * 0.03;

      const targetHeadYaw = THREE.MathUtils.clamp(
        pointerState.x * 0.42 + idleLookYaw,
        -maxHeadYaw,
        maxHeadYaw
      );
      const targetHeadPitch = THREE.MathUtils.clamp(
        -pointerState.y * 0.22 + idleLookPitch,
        -maxHeadPitch,
        maxHeadPitch
      );

      head.rotation.y = THREE.MathUtils.lerp(
        head.rotation.y,
        targetHeadYaw,
        Math.min(1, delta * headFollowSpeed)
      );
      head.rotation.x = THREE.MathUtils.lerp(
        head.rotation.x,
        targetHeadPitch,
        Math.min(1, delta * headFollowSpeed)
      );
    }

    if (leftArm) {
      leftArm.rotation.z = 0.08 + Math.sin(t * 1.1) * 0.02;
      leftArm.rotation.x = Math.cos(t * 0.8) * 0.025;
    }
    if (rightArm) {
      rightArm.rotation.z = -0.08 - Math.sin(t * 1.1) * 0.02;
      rightArm.rotation.x = -Math.cos(t * 0.8) * 0.025;
    }

    if (chestCore) {
      const mat = chestCore.material as THREE.MeshStandardMaterial;
      if (mat && typeof mat.emissiveIntensity === "number") {
        mat.emissiveIntensity = 0.9 + Math.sin(t * 2.2) * 0.25;
      }
    }
  });

  return null;
}
