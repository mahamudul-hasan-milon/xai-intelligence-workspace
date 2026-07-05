"use client";

import { motion } from "framer-motion";

const insights = [
  {
    title: "Cross-sell opportunity",
    detail: "High-likelihood expansion within target accounts",
  },
  { title: "Capacity alert", detail: "Regional throughput imbalance detected" },
  {
    title: "Workflow recommendation",
    detail: "Suggested step automation for 3 repeat tasks",
  },
];

export function RecentInsights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="rounded-[24px] border border-border/80 bg-surface p-5 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-base font-semibold text-textPrimary">
            Recent AI insights
          </p>
          <p className="mt-1 text-sm text-textSecondary">
            Auto-generated signals and next steps
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {insights.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-border/80 bg-background/80 p-4"
          >
            <p className="text-sm font-semibold text-textPrimary">
              {item.title}
            </p>
            <p className="mt-1 text-sm text-textSecondary">{item.detail}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
