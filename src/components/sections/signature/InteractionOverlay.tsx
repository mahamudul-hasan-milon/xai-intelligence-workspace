"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface InteractionOverlayProps {
  active: boolean;
}

export function InteractionOverlay({ active }: InteractionOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: active ? 1 : 0.8 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="pointer-events-none absolute inset-0 flex items-end justify-between rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(91,140,255,0.2),_transparent_56%)] p-5 sm:p-6"
    >
      <div className="max-w-md rounded-[24px] border border-white/10 bg-slate-950/45 px-4 py-3 shadow-[0_10px_35px_rgba(2,6,23,0.28)] backdrop-blur-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-cyan-300/90">
          Structured Intelligence
        </p>
        <p className="mt-2 text-sm leading-7 text-slate-200/95">
          Signals converge into a stable representation that can be reviewed,
          reasoned over, and operationalized with confidence.
        </p>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/45 px-3 py-2 text-sm font-medium text-slate-200 shadow-[0_8px_24px_rgba(2,6,23,0.22)] backdrop-blur-xl">
        <Sparkles size={14} className="text-cyan-300" />
        Interactive Model
      </div>
    </motion.div>
  );
}
