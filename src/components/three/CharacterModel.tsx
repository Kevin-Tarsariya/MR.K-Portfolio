"use client";

import React, { useEffect, useMemo } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";
import { threeConfig } from "@/data/threeConfig";

interface CharacterModelProps {
  onMixerReady?: (mixer: THREE.AnimationMixer | null) => void;
}

function GltfCharacter({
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

function ProceduralDeveloperAvatar() {
  const materials = useMemo(() => {
    return {
      jacket: new THREE.MeshStandardMaterial({
        color: "#1a1a1d",
        roughness: 0.55,
        metalness: 0.18,
      }),
      jacketTrim: new THREE.MeshStandardMaterial({
        color: "#27272a",
        roughness: 0.4,
        metalness: 0.35,
      }),
      pants: new THREE.MeshStandardMaterial({
        color: "#141416",
        roughness: 0.72,
        metalness: 0.1,
      }),
      skin: new THREE.MeshStandardMaterial({
        color: "#d4a383",
        roughness: 0.52,
        metalness: 0.04,
      }),
      hair: new THREE.MeshStandardMaterial({
        color: "#18181b",
        roughness: 0.65,
        metalness: 0.08,
      }),
      orangeAccent: new THREE.MeshStandardMaterial({
        color: "#FF6B24",
        emissive: "#FF6B24",
        emissiveIntensity: 0.9,
        roughness: 0.3,
        metalness: 0.4,
      }),
      glassesFrame: new THREE.MeshStandardMaterial({
        color: "#111113",
        roughness: 0.25,
        metalness: 0.75,
      }),
      lens: new THREE.MeshStandardMaterial({
        color: "#FF9A50",
        emissive: "#FF6B24",
        emissiveIntensity: 0.35,
        roughness: 0.1,
        metalness: 0.9,
        transparent: true,
        opacity: 0.45,
      }),
      shoe: new THREE.MeshStandardMaterial({
        color: "#161618",
        roughness: 0.5,
        metalness: 0.2,
      }),
    };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((mat) => mat.dispose());
    };
  }, [materials]);

  return (
    <group>
      <group position={[0, 0.72, 0]}>
        <mesh position={[0, 0.06, 0]} material={materials.pants}>
          <boxGeometry args={[0.42, 0.18, 0.24]} />
        </mesh>

        <group position={[-0.12, -0.34, 0]}>
          <mesh material={materials.pants}>
            <capsuleGeometry args={[0.085, 0.54, 8, 16]} />
          </mesh>
          <mesh position={[0, -0.36, 0.05]} material={materials.shoe}>
            <boxGeometry args={[0.14, 0.1, 0.24]} />
          </mesh>
          <mesh position={[0, -0.39, 0.05]} material={materials.orangeAccent}>
            <boxGeometry args={[0.145, 0.025, 0.245]} />
          </mesh>
        </group>

        <group position={[0.12, -0.34, 0]}>
          <mesh material={materials.pants}>
            <capsuleGeometry args={[0.085, 0.54, 8, 16]} />
          </mesh>
          <mesh position={[0, -0.36, 0.05]} material={materials.shoe}>
            <boxGeometry args={[0.14, 0.1, 0.24]} />
          </mesh>
          <mesh position={[0, -0.39, 0.05]} material={materials.orangeAccent}>
            <boxGeometry args={[0.145, 0.025, 0.245]} />
          </mesh>
        </group>
      </group>

      <group name="upperBody" position={[0, 0.85, 0]}>
        <mesh position={[0, 0.34, 0]} material={materials.jacket}>
          <capsuleGeometry args={[0.23, 0.44, 12, 24]} />
        </mesh>
        <mesh position={[0, 0.56, 0]} material={materials.jacketTrim}>
          <boxGeometry args={[0.52, 0.14, 0.25]} />
        </mesh>
        <mesh position={[0, 0.62, 0.02]} material={materials.orangeAccent}>
          <torusGeometry args={[0.12, 0.012, 8, 28]} />
        </mesh>
        <mesh position={[0, 0.34, 0.225]} material={materials.orangeAccent}>
          <boxGeometry args={[0.016, 0.46, 0.01]} />
        </mesh>
        <mesh
          name="chestCore"
          position={[0.1, 0.44, 0.22]}
          material={materials.orangeAccent}
        >
          <octahedronGeometry args={[0.032, 0]} />
        </mesh>
        <mesh position={[0, 0.69, 0]} material={materials.skin}>
          <cylinderGeometry args={[0.068, 0.075, 0.14, 16]} />
        </mesh>

        <group name="head" position={[0, 0.87, 0]}>
          <mesh material={materials.skin}>
            <sphereGeometry args={[0.175, 24, 24]} />
          </mesh>
          <mesh position={[0, 0.055, -0.02]} material={materials.hair}>
            <sphereGeometry
              args={[0.184, 24, 20, 0, Math.PI * 2, 0, Math.PI * 0.58]}
            />
          </mesh>
          <mesh
            position={[0, 0.11, 0.07]}
            rotation={[0.35, 0, 0]}
            material={materials.hair}
          >
            <boxGeometry args={[0.24, 0.08, 0.14]} />
          </mesh>

          <group position={[0, 0.015, 0.165]}>
            <mesh position={[-0.062, 0, 0]} material={materials.glassesFrame}>
              <boxGeometry args={[0.095, 0.055, 0.018]} />
            </mesh>
            <mesh position={[-0.062, 0, 0.004]} material={materials.lens}>
              <planeGeometry args={[0.08, 0.042]} />
            </mesh>
            <mesh position={[0.062, 0, 0]} material={materials.glassesFrame}>
              <boxGeometry args={[0.095, 0.055, 0.018]} />
            </mesh>
            <mesh position={[0.062, 0, 0.004]} material={materials.lens}>
              <planeGeometry args={[0.08, 0.042]} />
            </mesh>
            <mesh position={[0, 0.008, 0]} material={materials.glassesFrame}>
              <boxGeometry args={[0.035, 0.012, 0.014]} />
            </mesh>
          </group>
        </group>

        <group name="leftArm" position={[-0.31, 0.54, 0]}>
          <mesh position={[0, -0.22, 0]} material={materials.jacket}>
            <capsuleGeometry args={[0.068, 0.38, 8, 16]} />
          </mesh>
          <mesh position={[0, -0.4, 0]} material={materials.orangeAccent}>
            <cylinderGeometry args={[0.062, 0.062, 0.025, 16]} />
          </mesh>
          <mesh position={[0, -0.47, 0.01]} material={materials.skin}>
            <sphereGeometry args={[0.058, 14, 14]} />
          </mesh>
        </group>

        <group name="rightArm" position={[0.31, 0.54, 0]}>
          <mesh position={[0, -0.22, 0]} material={materials.jacket}>
            <capsuleGeometry args={[0.068, 0.38, 8, 16]} />
          </mesh>
          <mesh position={[0, -0.4, 0]} material={materials.orangeAccent}>
            <cylinderGeometry args={[0.062, 0.062, 0.025, 16]} />
          </mesh>
          <mesh position={[0, -0.47, 0.01]} material={materials.skin}>
            <sphereGeometry args={[0.058, 14, 14]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function CharacterModel({ onMixerReady }: CharacterModelProps) {
  const { useGltfIfAvailable, modelPath } = threeConfig.character;

  if (useGltfIfAvailable && modelPath) {
    return <GltfCharacter modelPath={modelPath} onMixerReady={onMixerReady} />;
  }

  return <ProceduralDeveloperAvatar />;
}
