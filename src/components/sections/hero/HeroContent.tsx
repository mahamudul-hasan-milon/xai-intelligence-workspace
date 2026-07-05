"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function HeroContent() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="max-w-2xl"
    >
      <motion.div variants={item} className="mb-6">
        <Badge>AI Intelligence Platform</Badge>
      </motion.div>

      <motion.h1
        variants={item}
        className="text-4xl font-semibold tracking-tight text-textPrimary sm:text-5xl lg:text-6xl"
      >
        Transform raw data into structured intelligence.
      </motion.h1>

      <motion.p
        variants={item}
        className="mt-6 max-w-xl text-lg leading-8 text-textSecondary sm:text-xl"
      >
        XAI gives modern teams the clarity to turn fragmented signals into
        trusted, decision-ready intelligence.
      </motion.p>

      <motion.div
        variants={item}
        className="mt-8 flex flex-wrap items-center gap-4"
      >
        <Button type="button">Explore Platform</Button>
        <Button type="button" variant="secondary">
          Request Demo
        </Button>
      </motion.div>
    </motion.div>
  );
}
