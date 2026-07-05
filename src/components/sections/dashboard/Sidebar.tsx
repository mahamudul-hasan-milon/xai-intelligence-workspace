"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Bot,
  LayoutGrid,
  Radar,
  Settings,
  Sparkles,
  Workflow,
} from "lucide-react";

const items = [
  { label: "Overview", icon: LayoutGrid, active: true },
  { label: "Signals", icon: Radar },
  { label: "Automations", icon: Workflow },
  { label: "Insights", icon: Sparkles },
  { label: "System", icon: Settings },
];

export function Sidebar() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="hidden w-72 shrink-0 flex-col justify-between rounded-[28px] border border-border/80 bg-primary px-5 py-6 text-white lg:flex"
    >
      <div>
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-3 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/80">
            <Bot size={18} />
          </div>
          <div>
            <p className="text-sm font-semibold">XAI Console</p>
            <p className="text-xs text-white/70">Operations Center</p>
          </div>
        </div>

        <nav className="mt-8 space-y-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all ${
                  item.active
                    ? "bg-white/15 text-white"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="rounded-[24px] border border-white/10 bg-white/10 p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-accent/70 p-2">
            <Activity size={16} />
          </div>
          <div>
            <p className="text-sm font-semibold">System health</p>
            <p className="text-xs text-white/70">All pipelines active</p>
          </div>
        </div>
      </div>
    </motion.aside>
  );
}
