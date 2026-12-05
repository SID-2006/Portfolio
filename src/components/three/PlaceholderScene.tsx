"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

/**
 * Minimal starter 3D scene placeholder ready to be replaced with custom portfolio visuals.
 */
export function PlaceholderScene() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.35;
    meshRef.current.rotation.x += delta * 0.15;
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 4, 4]} intensity={1.2} />
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshStandardMaterial
          color="#71717a"
          wireframe
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>
    </>
  );
}

