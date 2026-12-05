"use client";

import { useMemo, useRef } from "react";
import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface HeroSceneProps {
  reducedMotion?: boolean;
}

const PARTICLE_COUNT = 96;

/**
 * Deterministic Fibonacci-sphere particle generator so SSR/client state never diverges.
 */
function createParticlePositions(count: number): Float32Array {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const y = 1 - 2 * t;
    const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    const shellRadius = 1.88 + ((i * 37) % 10) * 0.085;

    positions[i * 3] = Math.cos(theta) * radiusAtY * shellRadius;
    positions[i * 3 + 1] = y * shellRadius;
    positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * shellRadius;
  }

  return positions;
}

/**
 * Interactive dark sci-fi 3D geometric sphere centerpiece with PBR reflections,
 * violet wireframe shell, orbital rings, and deterministic floating particles.
 */
export function HeroScene({ reducedMotion = false }: HeroSceneProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const glassSphereRef = useRef<THREE.Mesh>(null);
  const wireMeshRef = useRef<THREE.Mesh>(null);
  const primaryOrbitRef = useRef<THREE.Group>(null);
  const secondaryOrbitRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const particleGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(createParticlePositions(PARTICLE_COUNT), 3),
    );
    return geometry;
  }, []);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const damp = 1 - Math.exp(-3.5 * clampedDelta);

    if (rootGroupRef.current) {
      const targetX = reducedMotion ? 0 : state.pointer.y * 0.2;
      const targetY = reducedMotion ? 0 : state.pointer.x * 0.28;

      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        targetX,
        damp,
      );
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        targetY,
        damp,
      );
    }

    if (reducedMotion) return;

    const elapsed = state.clock.elapsedTime;

    if (glassSphereRef.current) {
      glassSphereRef.current.rotation.y += clampedDelta * 0.16;
      glassSphereRef.current.rotation.x += clampedDelta * 0.06;
    }

    if (wireMeshRef.current) {
      wireMeshRef.current.rotation.y -= clampedDelta * 0.14;
      wireMeshRef.current.rotation.z += clampedDelta * 0.05;
    }

    if (primaryOrbitRef.current) {
      primaryOrbitRef.current.rotation.z += clampedDelta * 0.24;
    }

    if (secondaryOrbitRef.current) {
      secondaryOrbitRef.current.rotation.z -= clampedDelta * 0.16;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += clampedDelta * 0.045;
      particlesRef.current.position.y = Math.sin(elapsed * 0.5) * 0.045;
    }
  });

  return (
    <>
      {/* Single-frame procedural studio reflections for metallic/glass PBR shading */}
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#38bdf8"
          scale={[6, 2, 1]}
          position={[4, 3, 4]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#a78bfa"
          scale={[6, 2, 1]}
          position={[-4, -2.5, 3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={1.6}
          color="#e0f2fe"
          scale={2.5}
          position={[0, 5, -2]}
          target={[0, 0, 0]}
        />
      </Environment>

      <ambientLight intensity={0.35} color="#cbd5e1" />
      <pointLight position={[3.4, 2.8, 3.2]} intensity={16} color="#38bdf8" />
      <pointLight position={[-3.2, -2.4, 2.4]} intensity={15} color="#8b5cf6" />
      <directionalLight position={[0, 4, -3]} intensity={1} color="#93c5fd" />

      <group ref={rootGroupRef}>
        {/* Inner luminous energy core */}
        <mesh>
          <sphereGeometry args={[0.7, 32, 32]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive="#2563eb"
            emissiveIntensity={0.85}
            roughness={0.35}
            metalness={0.25}
          />
        </mesh>

        {/* Outer metallic/glass iridescent shell */}
        <mesh ref={glassSphereRef}>
          <sphereGeometry args={[1.08, 48, 48]} />
          <meshPhysicalMaterial
            color="#0f172a"
            emissive="#1e1b4b"
            emissiveIntensity={0.22}
            metalness={0.85}
            roughness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.05}
            reflectivity={1}
            ior={1.5}
            iridescence={0.68}
            iridescenceIOR={1.35}
            transparent
            opacity={0.74}
          />
        </mesh>

        {/* Preserved outer violet geodesic wireframe structure */}
        <mesh ref={wireMeshRef}>
          <icosahedronGeometry args={[1.38, 2]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#7c3aed"
            emissiveIntensity={0.62}
            wireframe
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Primary tilted electric-blue orbital ring + orbiting satellite node */}
        <group
          ref={primaryOrbitRef}
          rotation={[Math.PI / 2.75, Math.PI / 7, 0]}
        >
          <mesh>
            <torusGeometry args={[1.72, 0.012, 16, 100]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={1}
              transparent
              opacity={0.55}
            />
          </mesh>
          <mesh position={[1.72, 0, 0]}>
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshStandardMaterial
              color="#e0f2fe"
              emissive="#38bdf8"
              emissiveIntensity={2}
            />
          </mesh>
        </group>

        {/* Secondary counter-tilted violet orbital ring */}
        <mesh
          ref={secondaryOrbitRef}
          rotation={[-Math.PI / 3.2, -Math.PI / 5, 0]}
        >
          <torusGeometry args={[1.56, 0.008, 12, 96]} />
          <meshStandardMaterial
            color="#a78bfa"
            emissive="#8b5cf6"
            emissiveIntensity={0.85}
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Subtle deterministic floating particles */}
        <points ref={particlesRef} geometry={particleGeometry}>
          <pointsMaterial
            color="#7dd3fc"
            size={0.032}
            sizeAttenuation
            transparent
            opacity={0.72}
            depthWrite={false}
          />
        </points>
      </group>
    </>
  );
}
