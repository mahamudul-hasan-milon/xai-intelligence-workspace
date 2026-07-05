"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { InsightCard } from "./InsightCard";

gsap.registerPlugin(ScrollTrigger);

const sources = [
  { label: "CSV", accent: "#5b8cff" },
  { label: "API", accent: "#6d7cff" },
  { label: "Database", accent: "#4f96ff" },
  { label: "PDF", accent: "#1f3a7a" },
  { label: "CRM", accent: "#6bb6ff" },
  { label: "ERP", accent: "#7b91ff" },
];

const analysisNodes = [
  { label: "Signal Layer", detail: "Contextual classification" },
  { label: "Reasoning Mesh", detail: "Pattern synthesis" },
  { label: "Decision Layer", detail: "Actionable output" },
];

const insights = [
  {
    title: "Forecasted demand",
    description:
      "Demand signals and seasonal variance align to a likely uplift in the next 14 days.",
  },
  {
    title: "Operational risk",
    description:
      "Inventory and fulfillment data indicate a tightening bottleneck in the west region.",
  },
  {
    title: "Recommendation",
    description:
      "Reallocate service capacity and trigger follow-up automation for the affected accounts.",
  },
];

export function InsightTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageOneRef = useRef<HTMLDivElement>(null);
  const stageTwoRef = useRef<HTMLDivElement>(null);
  const stageThreeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = [
      stageOneRef.current,
      stageTwoRef.current,
      stageThreeRef.current,
    ].filter(Boolean) as HTMLElement[];

    sections.forEach((section, index) => {
      gsap.fromTo(
        section,
        { opacity: 0.2, y: 36, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.fromTo(
        section.querySelectorAll(".flow-pill"),
        { opacity: 0, y: 12, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.08,
          delay: 0.15 + index * 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    const flowLines =
      containerRef.current?.querySelectorAll<SVGPathElement>(".flow-line");

    if (flowLines && flowLines.length > 0) {
      gsap.fromTo(
        flowLines,
        { strokeDashoffset: 600 },
        {
          strokeDashoffset: 0,
          duration: 1.5,
          ease: "power2.inOut",
          stagger: 0.15,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <div ref={containerRef} className="space-y-8">
      <div
        ref={stageOneRef}
        className="rounded-[32px] border border-border/80 bg-[linear-gradient(135deg,_rgba(255,255,255,0.98),_rgba(247,249,255,0.94))] p-8 shadow-sm sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
              Stage 01
            </p>
            <h4 className="mt-3 text-2xl font-semibold text-textPrimary">
              Ingest data from every signal source
            </h4>
            <p className="mt-3 text-base leading-8 text-textSecondary">
              Incoming data streams are normalized, qualified, and prepared for
              analysis without losing their original context.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-[24px] border border-border/80 bg-background/80 p-6">
            <svg
              viewBox="0 0 600 260"
              className="h-full w-full"
              aria-label="Data ingestion flow"
            >
              <path
                className="flow-line"
                d="M70 120 C 140 120, 170 70, 250 70"
                stroke="#5b8cff"
                strokeWidth="3"
                fill="none"
                strokeDasharray="10 10"
              />
              <path
                className="flow-line"
                d="M250 70 C 330 70, 360 120, 430 120"
                stroke="#7f9dff"
                strokeWidth="3"
                fill="none"
                strokeDasharray="10 10"
              />
              <path
                className="flow-line"
                d="M70 160 C 150 160, 180 210, 250 210"
                stroke="#3c6cd9"
                strokeWidth="3"
                fill="none"
                strokeDasharray="10 10"
              />
              <path
                className="flow-line"
                d="M250 210 C 330 210, 360 160, 430 160"
                stroke="#87afff"
                strokeWidth="3"
                fill="none"
                strokeDasharray="10 10"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center gap-3">
              {sources.map((source) => (
                <motion.div
                  key={source.label}
                  whileHover={{ y: -3, scale: 1.02 }}
                  className="flow-pill rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-textPrimary shadow-sm"
                >
                  <span
                    className="mr-2 inline-block h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: source.accent }}
                  />
                  {source.label}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        ref={stageTwoRef}
        className="rounded-[32px] border border-border/80 bg-[linear-gradient(135deg,_rgba(243,247,255,0.98),_rgba(255,255,255,0.95))] p-8 shadow-sm sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="rounded-[28px] border border-border/80 bg-background/80 p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {analysisNodes.map((node) => (
                <motion.div
                  key={node.label}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="flow-pill rounded-2xl border border-border bg-surface p-4 shadow-sm"
                >
                  <div className="mb-3 h-2.5 w-14 rounded-full bg-accent/80" />
                  <h5 className="text-sm font-semibold text-textPrimary">
                    {node.label}
                  </h5>
                  <p className="mt-2 text-sm text-textSecondary">
                    {node.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
              Stage 02
            </p>
            <h4 className="mt-3 text-2xl font-semibold text-textPrimary">
              Analyze with abstract intelligence layers
            </h4>
            <p className="mt-3 text-base leading-8 text-textSecondary">
              Patterns emerge through a mesh of reasoning, connectivity, and
              probabilistic interpretation rather than literal machine imagery.
            </p>
          </div>
        </div>
      </div>

      <div
        ref={stageThreeRef}
        className="rounded-[32px] border border-border/80 bg-[linear-gradient(135deg,_rgba(255,255,255,0.98),_rgba(245,247,255,0.95))] p-8 shadow-sm sm:p-10"
      >
        <div className="space-y-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
              Stage 03
            </p>
            <h4 className="mt-3 text-2xl font-semibold text-textPrimary">
              Generate insight, guidance, and action
            </h4>
            <p className="mt-3 text-base leading-8 text-textSecondary">
              The final layer converts organized understanding into
              recommendations, automation steps, and clear next best actions.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {insights.map((item) => (
              <InsightCard
                key={item.title}
                title={item.title}
                description={item.description}
                accent="#18a37f"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
