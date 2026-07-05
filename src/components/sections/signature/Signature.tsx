"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { InteractionOverlay } from "./InteractionOverlay";

gsap.registerPlugin(ScrollTrigger);

const Canvas = dynamic(
  async () => {
    const fiber = await import("@react-three/fiber");
    return fiber.Canvas;
  },
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[440px] items-center justify-center rounded-[36px] border border-white/10 bg-slate-950/70 text-sm text-slate-300">
        Preparing signature experience...
      </div>
    ),
  },
);

const Scene = dynamic(
  async () => {
    const mod = await import("./SignatureScene");
    return mod.SignatureScene;
  },
  { ssr: false },
);

export function Signature() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const progress = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 1.2]);
  const rotateX = useTransform(pointerY, [-1, 1], [0.1, -0.1]);
  const rotateY = useTransform(pointerX, [-1, 1], [-0.18, 0.18]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(
      section.querySelectorAll(".signature-animate"),
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      },
    );

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  const labels = useMemo(
    () => [
      { label: "Raw Data", className: "text-cyan-200" },
      { label: "Pattern Recognition", className: "text-sky-200" },
      { label: "Structured Intelligence", className: "text-violet-200" },
      { label: "Actionable Insight", className: "text-emerald-200" },
      { label: "AI Automation", className: "text-amber-200" },
    ],
    [],
  );

  return (
    <div ref={sectionRef}>
      <Section className="border-t border-white/10 bg-[radial-gradient(circle_at_top,_rgba(91,140,255,0.15),_transparent_40%),_linear-gradient(180deg,_#07111f_0%,_#020611_100%)] text-slate-100">
        <Container>
          <div className="grid items-center gap-10 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:py-28">
            <div className="max-w-xl space-y-6">
              <motion.div className="signature-animate">
                <p className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-[11px] font-semibold uppercase tracking-[0.34em] text-transparent">
                  Signal Flow
                </p>
              </motion.div>
              <motion.h2 className="signature-animate max-w-xl bg-gradient-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-4xl font-semibold tracking-[-0.02em] text-transparent sm:text-5xl">
                From raw signals to structured decisions.
              </motion.h2>
              <motion.p className="signature-animate max-w-lg text-base leading-8 text-slate-200/90 sm:text-lg">
                Each layer is resolved into a stable representation that can be
                reviewed, reasoned over, and operationalized with confidence.
              </motion.p>
              <motion.div className="signature-animate flex flex-wrap gap-2.5">
                {labels.map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -2, scale: 1.01 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="rounded-full border border-white/10 bg-slate-950/35 px-3 py-2 text-sm font-medium shadow-[0_8px_24px_rgba(2,6,23,0.16)] backdrop-blur-xl"
                  >
                    <span className={item.className}>{item.label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <motion.div
              role="group"
              aria-label="Interactive intelligence visualization"
              tabIndex={0}
              className="relative"
              whileHover={{ scale: 1.005, y: -2 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onHoverStart={() => setHovered(true)}
              onHoverEnd={() => setHovered(false)}
              onFocus={() => setHovered(true)}
              onBlur={() => setHovered(false)}
              onMouseMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
                pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
              }}
              style={{ rotateX, rotateY, transformPerspective: 1000 }}
            >
              <div className="relative h-[440px] overflow-hidden rounded-[36px] border border-white/10 bg-slate-950/70 p-4 shadow-[0_24px_80px_rgba(15,23,42,0.35)] ring-1 ring-white/10 sm:h-[520px]">
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center text-sm text-slate-300">
                      Loading interactive core...
                    </div>
                  }
                >
                  <Canvas
                    camera={{ position: [0, 0, 6], fov: 40 }}
                    dpr={[1, 2]}
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    <Scene progress={progress} hover={hovered} />
                  </Canvas>
                </Suspense>
                <InteractionOverlay active={hovered} />
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
