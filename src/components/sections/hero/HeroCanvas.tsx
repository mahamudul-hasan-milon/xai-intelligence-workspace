"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import type { MotionValue } from "framer-motion";
import { HeroScene } from "./HeroScene";

const Canvas = dynamic(
  async () => {
    const fiber = await import("@react-three/fiber");
    return fiber.Canvas;
  },
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[360px] items-center justify-center rounded-[28px] border border-border/70 bg-surface/70 text-sm text-textSecondary">
        Loading 3D experience...
      </div>
    ),
  },
);

interface HeroCanvasProps {
  scrollProgress: MotionValue<number>;
}

export function HeroCanvas({ scrollProgress }: HeroCanvasProps) {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[32px] border border-border/70 bg-surface/70 p-4 shadow-sm sm:h-[500px] lg:h-[560px]">
      <Suspense
        fallback={
          <div className="flex h-full items-center justify-center rounded-[24px] border border-border/70 bg-background text-sm text-textSecondary">
            Preparing immersive scene...
          </div>
        }
      >
        <Canvas
          camera={{ position: [0, 0, 5.4], fov: 45 }}
          dpr={[1, 2]}
          className="h-full w-full"
        >
          <HeroScene scrollProgress={scrollProgress} />
        </Canvas>
      </Suspense>
    </div>
  );
}
