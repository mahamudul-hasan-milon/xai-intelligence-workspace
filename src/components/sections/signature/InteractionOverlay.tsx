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
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="pointer-events-none absolute inset-0 flex items-end justify-between rounded-[36px] border border-white/10 bg-[radial-gradient(circle_at_top,_rgba(91,140,255,0.20),_transparent_55%)] p-6"
    >
      <div className="max-w-md rounded-[24px] border border-white/10 bg-slate-950/40 px-4 py-3 backdrop-blur-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Signature Interaction
        </p>
        <p className="mt-2 text-sm leading-7 text-slate-200">
          Structure emerges from motion. Scroll to guide the intelligence core
          into form.
        </p>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/40 px-3 py-2 text-sm text-slate-200 backdrop-blur-xl">
        <Sparkles size={14} className="text-cyan-300" />
        Interactive
      </div>
    </motion.div>
  );
}
