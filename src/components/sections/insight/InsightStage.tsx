"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface InsightStageProps {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
}

export function InsightStage({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: InsightStageProps) {
  return (
    <section
      id={id}
      className={cn("min-h-screen py-20 sm:py-24 lg:py-28", className)}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
            {eyebrow}
          </p>
          <h3 className="mt-4 text-3xl font-semibold tracking-tight text-textPrimary sm:text-4xl">
            {title}
          </h3>
          <p className="mt-4 text-lg leading-8 text-textSecondary">
            {description}
          </p>
        </motion.div>
        <div>{children}</div>
      </div>
    </section>
  );
}
