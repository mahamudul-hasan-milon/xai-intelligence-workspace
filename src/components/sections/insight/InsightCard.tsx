"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface InsightCardProps {
  title: string;
  description: string;
  accent?: string;
  className?: string;
}

export function InsightCard({
  title,
  description,
  accent = "#5b8cff",
  className,
}: InsightCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01, transition: { duration: 0.2 } }}
      className={cn(
        "rounded-2xl border border-border/80 bg-surface/90 p-5 shadow-sm backdrop-blur",
        className,
      )}
    >
      <div
        className="mb-4 h-2 w-16 rounded-full"
        style={{ backgroundColor: accent }}
      />
      <h3 className="text-lg font-semibold text-textPrimary">{title}</h3>
      <p className="mt-2 text-sm leading-7 text-textSecondary">{description}</p>
    </motion.div>
  );
}
