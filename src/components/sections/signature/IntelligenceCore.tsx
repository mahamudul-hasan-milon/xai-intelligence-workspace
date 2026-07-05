"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface IntelligenceCoreProps {
  progress: number;
  hover: boolean;
}

export function IntelligenceCore({ progress, hover }: IntelligenceCoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!groupRef.current || !coreRef.current) return;
    groupRef.current.rotation.y += delta * 0.08;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      hover ? 0.18 : 0.08,
      0.04,
    );
    const targetScale = 0.9 + progress * 0.6 + (hover ? 0.08 : 0);
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.04),
    );
    coreRef.current.rotation.z += delta * 0.16;
    coreRef.current.rotation.y += delta * 0.12;
  });

  return (
    <group ref={groupRef}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.0, 2]} />
        <meshPhysicalMaterial
          color="#0b1220"
          emissive="#5b8cff"
          emissiveIntensity={0.45}
          roughness={0.2}
          metalness={0.45}
          transparent
          opacity={0.95}
        />
      </mesh>
      <mesh>
        <octahedronGeometry args={[1.28, 0]} />
        <meshBasicMaterial color="#7de1ff" transparent opacity={0.16} />
      </mesh>
      <mesh rotation={[0.4, 0.8, 0.2]}>
        <torusKnotGeometry args={[0.9, 0.12, 220, 24, 2, 3]} />
        <meshBasicMaterial color="#6ea8ff" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}
