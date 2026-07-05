"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface NodeNetworkProps {
  progress: number;
  hover: boolean;
}

export function NodeNetwork({ progress, hover }: NodeNetworkProps) {
  const groupRef = useRef<THREE.Group>(null);

  const nodes = useMemo(() => {
    const points = [] as Array<{ x: number; y: number; z: number }>;
    for (let i = 0; i < 22; i += 1) {
      points.push({
        x: Math.cos((i / 22) * Math.PI * 2) * 1.2,
        y: Math.sin((i / 22) * Math.PI * 2) * 0.7,
        z: (Math.random() - 0.5) * 0.8,
      });
    }
    return points;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      hover ? 0.4 : 0.2 + progress * 0.4,
      0.04,
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      hover ? 0.18 : 0.08 + progress * 0.1,
      0.04,
    );
    groupRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.7) * 0.08 + progress * -0.12;
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, index) => (
        <group key={index}>
          <mesh position={[node.x, node.y, node.z]}>
            <sphereGeometry args={[0.035 + progress * 0.01, 12, 12]} />
            <meshBasicMaterial
              color={index % 2 === 0 ? "#5b8cff" : "#7de1ff"}
            />
          </mesh>
          {index < nodes.length - 1 ? (
            <line>
              <bufferGeometry attach="geometry">
                <bufferAttribute
                  attach="attributes-position"
                  args={[
                    new Float32Array([
                      node.x,
                      node.y,
                      node.z,
                      nodes[(index + 1) % nodes.length].x,
                      nodes[(index + 1) % nodes.length].y,
                      nodes[(index + 1) % nodes.length].z,
                    ]),
                    3,
                  ]}
                />
              </bufferGeometry>
              <lineBasicMaterial color="#4d6ff3" transparent opacity={0.45} />
            </line>
          ) : null}
        </group>
      ))}
    </group>
  );
}
