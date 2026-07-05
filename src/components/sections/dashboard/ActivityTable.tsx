"use client";

import { motion } from "framer-motion";

const rows = [
  { action: "Anomaly cluster detected", time: "2m ago", state: "Resolved" },
  { action: "Forecast confidence updated", time: "14m ago", state: "Review" },
  { action: "Automation rule triggered", time: "31m ago", state: "Active" },
  { action: "Signal quality improved", time: "1h ago", state: "Stable" },
];

export function ActivityTable() {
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
            Recent activity
          </p>
          <p className="mt-1 text-sm text-textSecondary">
            System stream and operator actions
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[18px] border border-border/80">
        <table className="min-w-full divide-y divide-border/80 text-left text-sm">
          <thead className="bg-background/80 text-textSecondary">
            <tr>
              <th className="px-4 py-3 font-medium">Action</th>
              <th className="px-4 py-3 font-medium">Time</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/80 bg-surface">
            {rows.map((row) => (
              <tr
                key={row.action}
                className="transition-colors hover:bg-background/70"
              >
                <td className="px-4 py-3 text-textPrimary">{row.action}</td>
                <td className="px-4 py-3 text-textSecondary">{row.time}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-background px-2.5 py-1 text-xs font-medium text-textSecondary">
                    {row.state}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
