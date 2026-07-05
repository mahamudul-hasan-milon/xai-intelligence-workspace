"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface ChartCardProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  className?: string;
}

export function ChartCard({
  title,
  subtitle,
  children,
  className,
}: ChartCardProps) {
  return (
    <motion.div
      whileHover={{ y: -3, scale: 1.005 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "rounded-[24px] border border-border/80 bg-surface p-5 shadow-sm",
        className,
      )}
    >
      <div className="mb-5 flex items-start justify-between">
        <div>
          <p className="text-base font-semibold text-textPrimary">{title}</p>
          <p className="mt-1 text-sm text-textSecondary">{subtitle}</p>
        </div>
      </div>
      {children}
    </motion.div>
  );
}
