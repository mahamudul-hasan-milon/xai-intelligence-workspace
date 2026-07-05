"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface StatCardProps {
  title: string;
  value: string;
  detail: string;
  accent?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  detail,
  accent = "#5b8cff",
  className,
}: StatCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "rounded-[24px] border border-border/80 bg-surface p-5 shadow-sm",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-textSecondary">{title}</p>
        <div
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: accent }}
        />
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-textPrimary">
        {value}
      </p>
      <p className="mt-2 text-sm text-textSecondary">{detail}</p>
    </motion.div>
  );
}
