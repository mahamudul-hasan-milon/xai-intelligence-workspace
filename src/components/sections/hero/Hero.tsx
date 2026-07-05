"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { HeroCanvas } from "./HeroCanvas";
import { HeroContent } from "./HeroContent";

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

  return (
    <Section className="border-b border-border/80 bg-[radial-gradient(circle_at_top_left,_rgba(91,140,255,0.16),_transparent_45%)]">
      <Container>
        <div
          ref={heroRef}
          className="grid items-center gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28"
        >
          <HeroContent />

          <motion.div style={{ y, scale }} className="relative">
            <HeroCanvas scrollProgress={scrollYProgress} />
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
