"use client";

import { motion } from "framer-motion";
import { Bell, Search, Settings2 } from "lucide-react";

export function Topbar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="flex flex-col gap-4 rounded-[24px] border border-border/80 bg-surface/90 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
          Operations
        </p>
        <h3 className="mt-1 text-2xl font-semibold text-textPrimary">
          Intelligence Dashboard
        </h3>
      </div>

      <div className="flex items-center gap-3">
        <label className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-2 text-sm text-textSecondary">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search dashboard"
            className="w-32 bg-transparent outline-none sm:w-44"
            placeholder="Search"
          />
        </label>
        <button
          type="button"
          aria-label="Notifications"
          className="rounded-full border border-border bg-background p-2 text-textSecondary transition-colors hover:text-textPrimary"
        >
          <Bell size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Settings"
          className="rounded-full border border-border bg-background p-2 text-textSecondary transition-colors hover:text-textPrimary"
        >
          <Settings2 size={16} aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  );
}
