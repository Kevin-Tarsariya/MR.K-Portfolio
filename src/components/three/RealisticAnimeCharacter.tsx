"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";
import { threeConfig } from "@/data/threeConfig";
import { pointerState } from "@/lib/scrollStoryState";

interface RealisticAnimeCharacterProps {
  onMixerReady?: (mixer: THREE.AnimationMixer | null) => void;
}

function GltfAnimeCharacter({
  modelPath,
  onMixerReady,
}: {
  modelPath: string;
  onMixerReady?: (mixer: THREE.AnimationMixer | null) => void;
}) {
  const { scene, animations } = useGLTF(modelPath);
  const { actions, mixer } = useAnimations(animations, scene);

  useEffect(() => {
    onMixerReady?.(mixer);
    const firstAction = Object.values(actions)[0];
    if (firstAction) {
      firstAction.reset().fadeIn(0.4).play();
    }
    return () => {
      firstAction?.fadeOut(0.3);
      onMixerReady?.(null);
    };
  }, [actions, mixer, onMixerReady]);

  return <primitive object={scene} />;
}

/**
 * Original semi-realistic anime-inspired young adult male developer character:
 * sculpted jawline, expressive anime-realism eyes with catchlights & natural blinking,
 * layered modern haircut, and dark streetwear jacket with subtle #FF6B24 orange details.
 */
function AnimeRealismFallback() {
  const leftEyeRef = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const leftEyelidRef = useRef<THREE.Mesh>(null);
  const rightEyelidRef = useRef<THREE.Mesh>(null);

  const materials = useMemo(() => {
    return {
      jacket: new THREE.MeshStandardMaterial({
        color: "#18181b",
        roughness: 0.58,
        metalness: 0.16,
      }),
      hoodieTrim: new THREE.MeshStandardMaterial({
        color: "#232328",
        roughness: 0.48,
        metalness: 0.25,
      }),
      pants: new THREE.MeshStandardMaterial({
        color: "#121215",
        roughness: 0.75,
        metalness: 0.08,
      }),
      skin: new THREE.MeshPhysicalMaterial({
        color: "#e2b496",
        roughness: 0.44,
        metalness: 0.02,
        clearcoat: 0.06,
        clearcoatRoughness: 0.65,
      }),
      lip: new THREE.MeshStandardMaterial({
        color: "#c07d6a",
        roughness: 0.42,
        metalness: 0.02,
      }),
      hair: new THREE.MeshStandardMaterial({
        color: "#141418",
        roughness: 0.55,
        metalness: 0.12,
      }),
      sclera: new THREE.MeshStandardMaterial({
        color: "#fafafa",
        roughness: 0.18,
      }),
      iris: new THREE.MeshStandardMaterial({
        color: "#2b211a",
        roughness: 0.2,
      }),
      pupil: new THREE.MeshStandardMaterial({
        color: "#09090b",
        roughness: 0.1,
      }),
      catchlight: new THREE.MeshBasicMaterial({
        color: "#ffffff",
      }),
      orangeAccent: new THREE.MeshStandardMaterial({
        color: "#FF6B24",
        emissive: "#FF6B24",
        emissiveIntensity: 0.85,
        roughness: 0.28,
        metalness: 0.4,
      }),
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((mat) => mat.dispose());
    };
  }, [materials]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const cycle = t % 4.0;
    const isBlinking = cycle > 3.84 && cycle < 3.98;
    const scaleY = isBlinking ? 1.05 : 0.08;

    if (leftEyelidRef.current) leftEyelidRef.current.scale.y = scaleY;
    if (rightEyelidRef.current) rightEyelidRef.current.scale.y = scaleY;

    // Smooth eye gaze tracking toward cursor
    const targetEyeYaw = THREE.MathUtils.clamp(pointerState.x * 0.35, -0.32, 0.32);
    const targetEyePitch = THREE.MathUtils.clamp(-pointerState.y * 0.22, -0.2, 0.2);
    const eyeDamp = Math.min(1, delta * 10);

    if (leftEyeRef.current) {
      leftEyeRef.current.rotation.y = THREE.MathUtils.lerp(
        leftEyeRef.current.rotation.y,
        targetEyeYaw,
        eyeDamp
      );
      leftEyeRef.current.rotation.x = THREE.MathUtils.lerp(
        leftEyeRef.current.rotation.x,
        targetEyePitch,
        eyeDamp
      );
    }
    if (rightEyeRef.current) {
      rightEyeRef.current.rotation.y = THREE.MathUtils.lerp(
        rightEyeRef.current.rotation.y,
        targetEyeYaw,
        eyeDamp
      );
      rightEyeRef.current.rotation.x = THREE.MathUtils.lerp(
        rightEyeRef.current.rotation.x,
        targetEyePitch,
        eyeDamp
      );
    }
  });

  return (
    <group>
      {/* Lower body */}
      <group position={[0, 0.72, 0]}>
        <mesh position={[0, 0.06, 0]} material={materials.pants}>
          <boxGeometry args={[0.42, 0.18, 0.24]} />
        </mesh>
        <mesh position={[-0.12, -0.34, 0]} material={materials.pants}>
          <capsuleGeometry args={[0.085, 0.54, 8, 16]} />
        </mesh>
        <mesh position={[0.12, -0.34, 0]} material={materials.pants}>
          <capsuleGeometry args={[0.085, 0.54, 8, 16]} />
        </mesh>
      </group>

      {/* Upper body */}
      <group name="upperBody" position={[0, 0.85, 0]}>
        <mesh position={[0, 0.34, 0]} material={materials.jacket}>
          <capsuleGeometry args={[0.23, 0.44, 12, 24]} />
        </mesh>
        <mesh position={[0, 0.56, 0]} material={materials.hoodieTrim}>
          <boxGeometry args={[0.52, 0.14, 0.25]} />
        </mesh>
        <mesh position={[0, 0.34, 0.225]} material={materials.orangeAccent}>
          <boxGeometry args={[0.014, 0.46, 0.01]} />
        </mesh>
        <mesh
          name="chestCore"
          position={[0.1, 0.44, 0.22]}
          material={materials.orangeAccent}
        >
          <octahedronGeometry args={[0.028, 0]} />
        </mesh>

        {/* Neck */}
        <mesh position={[0, 0.69, 0]} material={materials.skin}>
          <cylinderGeometry args={[0.064, 0.072, 0.15, 20]} />
        </mesh>

        {/* Semi-realistic Anime-Inspired Head */}
        <group name="head" position={[0, 0.87, 0]}>
          {/* Cranium */}
          <mesh scale={[0.9, 1.06, 0.94]} material={materials.skin}>
            <sphereGeometry args={[0.168, 32, 32]} />
          </mesh>
          {/* Tapered anime-realism jawline */}
          <mesh
            position={[0, -0.092, 0.042]}
            scale={[0.78, 0.68, 0.82]}
            material={materials.skin}
          >
            <sphereGeometry args={[0.105, 24, 24]} />
          </mesh>

          {/* Ears */}
          <mesh
            position={[-0.154, -0.005, -0.01]}
            scale={[0.42, 0.85, 0.52]}
            material={materials.skin}
          >
            <sphereGeometry args={[0.04, 14, 14]} />
          </mesh>
          <mesh
            position={[0.154, -0.005, -0.01]}
            scale={[0.42, 0.85, 0.52]}
            material={materials.skin}
          >
            <sphereGeometry args={[0.04, 14, 14]} />
          </mesh>

          {/* Subtle nose & lips */}
          <mesh
            position={[0, -0.008, 0.155]}
            rotation={[-0.16, 0, 0]}
            material={materials.skin}
          >
            <boxGeometry args={[0.022, 0.052, 0.028]} />
          </mesh>
          <mesh position={[0, -0.032, 0.164]} material={materials.skin}>
            <sphereGeometry args={[0.015, 14, 14]} />
          </mesh>
          <mesh
            position={[0, -0.072, 0.145]}
            scale={[1.28, 0.42, 0.68]}
            material={materials.lip}
          >
            <sphereGeometry args={[0.022, 16, 12]} />
          </mesh>

          {/* Expressive Anime-Realism Eyes with Catchlights */}
          <group ref={leftEyeRef} position={[-0.054, 0.02, 0.138]}>
            <mesh scale={[1.15, 0.95, 0.8]} material={materials.sclera}>
              <sphereGeometry args={[0.022, 16, 16]} />
            </mesh>
            <mesh position={[0, 0, 0.014]} material={materials.iris}>
              <sphereGeometry args={[0.013, 14, 14]} />
            </mesh>
            <mesh position={[0, 0, 0.018]} material={materials.pupil}>
              <sphereGeometry args={[0.0065, 12, 12]} />
            </mesh>
            <mesh position={[0.004, 0.005, 0.021]} material={materials.catchlight}>
              <sphereGeometry args={[0.0025, 8, 8]} />
            </mesh>
            <mesh
              ref={leftEyelidRef}
              position={[0, 0.009, 0.012]}
              scale={[1.2, 0.08, 1]}
              material={materials.skin}
            >
              <sphereGeometry args={[0.023, 12, 12]} />
            </mesh>
          </group>

          <group ref={rightEyeRef} position={[0.054, 0.02, 0.138]}>
            <mesh scale={[1.15, 0.95, 0.8]} material={materials.sclera}>
              <sphereGeometry args={[0.022, 16, 16]} />
            </mesh>
            <mesh position={[0, 0, 0.014]} material={materials.iris}>
              <sphereGeometry args={[0.013, 14, 14]} />
            </mesh>
            <mesh position={[0, 0, 0.018]} material={materials.pupil}>
              <sphereGeometry args={[0.0065, 12, 12]} />
            </mesh>
            <mesh position={[0.004, 0.005, 0.021]} material={materials.catchlight}>
              <sphereGeometry args={[0.0025, 8, 8]} />
            </mesh>
            <mesh
              ref={rightEyelidRef}
              position={[0, 0.009, 0.012]}
              scale={[1.2, 0.08, 1]}
              material={materials.skin}
            >
              <sphereGeometry args={[0.023, 12, 12]} />
            </mesh>
          </group>

          {/* Eyebrows */}
          <mesh
            position={[-0.054, 0.054, 0.144]}
            rotation={[0, 0, 0.08]}
            material={materials.hair}
          >
            <boxGeometry args={[0.048, 0.008, 0.015]} />
          </mesh>
          <mesh
            position={[0.054, 0.054, 0.144]}
            rotation={[0, 0, -0.08]}
            material={materials.hair}
          >
            <boxGeometry args={[0.048, 0.008, 0.015]} />
          </mesh>

          {/* Stylish Modern Layered Hair */}
          <mesh
            position={[0, 0.06, -0.018]}
            scale={[0.96, 1.04, 1]}
            material={materials.hair}
          >
            <sphereGeometry
              args={[0.176, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.56]}
            />
          </mesh>
          {/* Textured front bangs */}
          <mesh
            position={[-0.045, 0.115, 0.085]}
            rotation={[0.38, -0.18, 0.12]}
            material={materials.hair}
          >
            <boxGeometry args={[0.095, 0.065, 0.1]} />
          </mesh>
          <mesh
            position={[0.045, 0.118, 0.082]}
            rotation={[0.35, 0.18, -0.12]}
            material={materials.hair}
          >
            <boxGeometry args={[0.095, 0.065, 0.1]} />
          </mesh>
        </group>

        {/* Arms */}
        <group name="leftArm" position={[-0.31, 0.54, 0]}>
          <mesh position={[0, -0.22, 0]} material={materials.jacket}>
            <capsuleGeometry args={[0.068, 0.38, 8, 16]} />
          </mesh>
          <mesh position={[0, -0.4, 0]} material={materials.orangeAccent}>
            <cylinderGeometry args={[0.062, 0.062, 0.022, 16]} />
          </mesh>
          <mesh position={[0, -0.47, 0.01]} material={materials.skin}>
            <sphereGeometry args={[0.056, 14, 14]} />
          </mesh>
        </group>

        <group name="rightArm" position={[0.31, 0.54, 0]}>
          <mesh position={[0, -0.22, 0]} material={materials.jacket}>
            <capsuleGeometry args={[0.068, 0.38, 8, 16]} />
          </mesh>
          <mesh position={[0, -0.4, 0]} material={materials.orangeAccent}>
            <cylinderGeometry args={[0.062, 0.062, 0.022, 16]} />
          </mesh>
          <mesh position={[0, -0.47, 0.01]} material={materials.skin}>
            <sphereGeometry args={[0.056, 14, 14]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function RealisticAnimeCharacter({
  onMixerReady,
}: RealisticAnimeCharacterProps) {
  const { useGltfIfAvailable, modelPath } = threeConfig.character;

  if (useGltfIfAvailable && modelPath) {
    return (
      <GltfAnimeCharacter modelPath={modelPath} onMixerReady={onMixerReady} />
    );
  }

  return <AnimeRealismFallback />;
}
