"use client";

import React, { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  WebGLErrorBoundary,
  isWebGLAvailable,
} from "@/components/ui/WebGLErrorBoundary";
import { SceneLoader } from "./SceneLoader";
import { SceneFallback } from "./SceneFallback";

function DimensionCore() {
  const outerRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (outerRef.current) {
      outerRef.current.rotation.y += delta * 0.35;
      outerRef.current.rotation.x += delta * 0.15;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y -= delta * 0.45;
      const s = 1 + Math.sin(t * 2) * 0.05;
      innerRef.current.scale.set(s, s, s);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.28;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.x -= delta * 0.24;
    }
  });

  return (
    <group>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 3, 3]} intensity={4} color="#FF6B24" />
      <pointLight position={[-3, -2, 2]} intensity={2} color="#FF9A50" />

      <mesh ref={outerRef}>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshStandardMaterial
          color="#FF6B24"
          wireframe
          emissive="#FF6B24"
          emissiveIntensity={0.45}
        />
      </mesh>

      <mesh ref={innerRef}>
        <octahedronGeometry args={[0.62, 0]} />
        <meshStandardMaterial
          color="#1a1a1a"
          metalness={0.88}
          roughness={0.18}
        />
      </mesh>

      <mesh ref={ring1Ref} rotation={[0.5, 0.2, 0]}>
        <torusGeometry args={[1.55, 0.02, 12, 64]} />
        <meshBasicMaterial color="#FF9A50" transparent opacity={0.5} />
      </mesh>

      <mesh ref={ring2Ref} rotation={[-0.6, 0.4, 0]}>
        <torusGeometry args={[1.82, 0.015, 12, 64]} />
        <meshBasicMaterial color="#303030" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

export function AboutScene() {
  const [webgl] = useState(() => isWebGLAvailable());

  if (!webgl) return <SceneFallback reason="3D core preview in fallback mode." />;

  return (
    <WebGLErrorBoundary fallback={<SceneFallback />}>
      <div className="relative w-full h-[320px] sm:h-[380px] rounded-3xl border border-[#303030] bg-[#171717]/60 overflow-hidden">
        <Suspense fallback={<SceneLoader />}>
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 4.8], fov: 42 }}
            gl={{ antialias: true, alpha: true }}
          >
            <DimensionCore />
          </Canvas>
        </Suspense>
        <div className="pointer-events-none absolute bottom-4 left-4 px-3 py-1.5 rounded-full border border-[#303030] bg-[#101010]/80 text-[11px] font-mono text-[#FF9A50]">
          MCA (C.C) // MIT-ADT
        </div>
      </div>
    </WebGLErrorBoundary>
  );
}
