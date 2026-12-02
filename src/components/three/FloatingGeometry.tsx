"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { QualityPreset } from "@/types/scene.types";

interface FloatingGeometryProps {
  quality: QualityPreset;
  reducedMotion?: boolean;
}

export function FloatingGeometry({
  quality,
  reducedMotion = false,
}: FloatingGeometryProps) {
  const groupRef = useRef<THREE.Group>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const cubeRef = useRef<THREE.Mesh>(null);
  const octaRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      const targetX = state.pointer.x * 0.18;
      const targetY = state.pointer.y * 0.12;
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        targetX,
        Math.min(1, delta * 2.2)
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        targetY,
        Math.min(1, delta * 2.2)
      );
    }

    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.22;
      torusRef.current.rotation.y += delta * 0.3;
      torusRef.current.position.y = 1.25 + Math.sin(t * 0.9) * 0.12;
    }

    if (cubeRef.current) {
      cubeRef.current.rotation.x += delta * 0.18;
      cubeRef.current.rotation.z += delta * 0.25;
      cubeRef.current.position.y = -0.6 + Math.cos(t * 0.85) * 0.14;
    }

    if (octaRef.current) {
      octaRef.current.rotation.y -= delta * 0.32;
      octaRef.current.position.y = 0.75 + Math.sin(t * 1.15 + 1.2) * 0.1;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.15;
    }
  });

  const isMobile = quality === "mobile";

  return (
    <group ref={groupRef}>
      <mesh ref={torusRef} position={[-1.7, 1.25, -1.4]}>
        <torusGeometry args={[0.32, 0.07, 14, 36]} />
        <meshStandardMaterial
          color="#FF6B24"
          emissive="#FF6B24"
          emissiveIntensity={0.45}
          metalness={0.75}
          roughness={0.25}
        />
      </mesh>

      <mesh ref={cubeRef} position={[1.75, -0.6, -1.1]}>
        <boxGeometry args={[0.34, 0.34, 0.34]} />
        <meshStandardMaterial color="#1e1e1e" metalness={0.85} roughness={0.2} />
      </mesh>

      {!isMobile && (
        <mesh ref={octaRef} position={[1.55, 0.75, -1.65]}>
          <octahedronGeometry args={[0.24, 0]} />
          <meshStandardMaterial
            color="#FF9A50"
            emissive="#FF6B24"
            emissiveIntensity={0.35}
            wireframe
          />
        </mesh>
      )}

      <mesh ref={ringRef} position={[0, 0.1, -1.8]} rotation={[0.25, -0.2, 0]}>
        <torusGeometry args={[1.65, 0.012, 12, 72]} />
        <meshBasicMaterial color="#FF6B24" transparent opacity={0.32} />
      </mesh>

      {!isMobile && (
        <mesh position={[-1.45, -0.55, -0.8]}>
          <sphereGeometry args={[0.12, 20, 20]} />
          <meshStandardMaterial
            color="#262626"
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>
      )}
    </group>
  );
}
