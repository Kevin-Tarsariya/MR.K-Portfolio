"use client";

import React from "react";

export function Environment() {
  return (
    <>
      <color attach="background" args={["#101010"]} />
      <fog attach="fog" args={["#101010", 5.5, 13.5]} />

      <group position={[0, -1.38, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <ringGeometry args={[0.85, 0.92, 64]} />
          <meshBasicMaterial color="#FF6B24" transparent opacity={0.48} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <circleGeometry args={[0.86, 48]} />
          <meshStandardMaterial
            color="#151515"
            metalness={0.6}
            roughness={0.45}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
          <ringGeometry args={[1.25, 1.27, 64]} />
          <meshBasicMaterial color="#303030" transparent opacity={0.65} />
        </mesh>
      </group>
    </>
  );
}
