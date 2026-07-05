"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import type { MotionValue } from "framer-motion";
import * as THREE from "three";

interface HeroSceneProps {
  scrollProgress: MotionValue<number>;
}

export function HeroScene({ scrollProgress }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const haloColor = useMemo(() => new THREE.Color("#5b8cff"), []);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const elapsed = state.clock.elapsedTime;
    const offset = scrollProgress.get() * 0.12;

    const targetRotationY = pointer.x * 0.22 + Math.sin(elapsed * 0.45) * 0.16;
    const targetRotationX = -pointer.y * 0.16 + Math.cos(elapsed * 0.35) * 0.12;

    group.rotation.y = THREE.MathUtils.lerp(
      group.rotation.y,
      targetRotationY,
      0.05,
    );
    group.rotation.x = THREE.MathUtils.lerp(
      group.rotation.x,
      targetRotationX,
      0.05,
    );
    group.position.y = Math.sin(elapsed * 0.9) * 0.12 - offset;
    group.scale.setScalar(1 + Math.sin(elapsed * 0.8) * 0.035 + offset * 0.02);

    if (coreRef.current) {
      coreRef.current.rotation.z += delta * 0.2;
      coreRef.current.rotation.y += delta * 0.16;
    }

    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.18;
      ringRef.current.rotation.z -= delta * 0.12;
    }

    haloColor.setHSL(0.6 + Math.sin(elapsed * 0.2) * 0.02, 0.76, 0.64);
  });

  return (
    <>
      <color attach="background" args={["#f6f7fb"]} />
      <fog attach="fog" args={["#f6f7fb", 3.5, 11]} />
      <ambientLight intensity={0.85} />
      <directionalLight
        position={[3, 2.5, 2]}
        intensity={1.4}
        color="#ffffff"
      />
      <pointLight position={[-2.4, 1.7, -2]} intensity={1.2} color="#5b8cff" />

      <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.35}>
        <group ref={groupRef}>
          <mesh ref={coreRef} castShadow receiveShadow scale={1.2}>
            <icosahedronGeometry args={[1.05, 2]} />
            <meshPhysicalMaterial
              color="#0b1220"
              emissive="#5b8cff"
              emissiveIntensity={0.35}
              roughness={0.18}
              metalness={0.4}
              transparent
              opacity={0.95}
            />
          </mesh>

          <mesh ref={ringRef} scale={1.3}>
            <torusKnotGeometry args={[0.86, 0.14, 220, 18, 2, 3]} />
            <meshBasicMaterial color="#5b8cff" transparent opacity={0.8} />
          </mesh>

          <mesh scale={1.01}>
            <icosahedronGeometry args={[0.92, 0]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.16} />
          </mesh>
        </group>
      </Float>

      <Sparkles count={70} scale={3.8} size={3.5} speed={0.15} opacity={0.22} />
      <Environment preset="city" />
    </>
  );
}
