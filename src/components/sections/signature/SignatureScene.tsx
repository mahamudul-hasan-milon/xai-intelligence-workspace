"use client";

import { Environment, Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";
import type { Group } from "three";
import { ParticleField } from "./ParticleField";
import { NodeNetwork } from "./NodeNetwork";
import { IntelligenceCore } from "./IntelligenceCore";

interface SignatureSceneProps {
  progress: MotionValue<number>;
  hover: boolean;
}

export function SignatureScene({ progress, hover }: SignatureSceneProps) {
  const groupRef = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.position.z =
      Math.sin(state.clock.elapsedTime * 0.5) * 0.08;
  });

  return (
    <>
      <color attach="background" args={["#020611"]} />
      <ambientLight intensity={1.05} />
      <directionalLight position={[3, 3, 4]} intensity={1.2} color="#f8fbff" />
      <pointLight position={[-2.2, 1, -2.3]} intensity={1.3} color="#5b8cff" />
      <pointLight position={[2.2, -0.8, 1.8]} intensity={0.8} color="#7de1ff" />

      <group ref={groupRef}>
        <Float speed={0.8} rotationIntensity={0.06} floatIntensity={0.25}>
          <group>
            <ParticleField progress={progress.get()} hover={hover} />
            <NodeNetwork progress={progress.get()} hover={hover} />
            <IntelligenceCore progress={progress.get()} hover={hover} />
          </group>
        </Float>
      </group>

      <Environment preset="night" />
    </>
  );
}
