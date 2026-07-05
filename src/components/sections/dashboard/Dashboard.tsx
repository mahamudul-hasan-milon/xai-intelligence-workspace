"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  ArrowUpRight,
  Cpu,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { ActivityTable } from "./ActivityTable";
import { ChartCard } from "./ChartCard";
import { RecentInsights } from "./RecentInsights";
import { Sidebar } from "./Sidebar";
import { StatCard } from "./StatCard";
import { Topbar } from "./Topbar";

gsap.registerPlugin(ScrollTrigger);

export function Dashboard() {
  const dashboardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards =
      dashboardRef.current?.querySelectorAll<HTMLElement>(".dashboard-card");
    if (!cards || cards.length === 0) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 20, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: dashboardRef.current,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      },
    );

    return () => ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }, []);

  return (
    <Section className="border-t border-border/80 bg-background">
      <Container>
        <div
          ref={dashboardRef}
          className="rounded-[36px] border border-border/80 bg-[linear-gradient(135deg,_rgba(248,250,255,0.96),_rgba(255,255,255,0.98))] p-3 shadow-[0_20px_80px_rgba(15,23,42,0.06)] sm:p-4 lg:p-5"
        >
          <div className="flex flex-col gap-4 lg:flex-row">
            <Sidebar />
            <div className="flex-1 space-y-4">
              <Topbar />

              <div className="grid gap-4 xl:grid-cols-3">
                <StatCard
                  title="AI Confidence"
                  value="94.2%"
                  detail="Model certainty across active streams"
                  accent="#5b8cff"
                  className="dashboard-card"
                />
                <StatCard
                  title="Signals Processed"
                  value="18.4K"
                  detail="Last 24 hours"
                  accent="#18a37f"
                  className="dashboard-card"
                />
                <StatCard
                  title="Automations"
                  value="312"
                  detail="Rules active in production"
                  accent="#f2a93b"
                  className="dashboard-card"
                />
              </div>

              <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
                <ChartCard
                  title="Confidence trend"
                  subtitle="Signal quality over the last 7 days"
                  className="dashboard-card"
                >
                  <div className="rounded-[20px] border border-border/80 bg-background/70 p-4">
                    <svg viewBox="0 0 420 180" className="h-48 w-full">
                      <path
                        d="M0 130 C 50 118, 80 110, 120 96 C 160 80, 190 74, 220 84 C 250 92, 280 106, 320 92 C 350 82, 380 54, 420 38 L 420 180 L 0 180 Z"
                        fill="#5b8cff"
                        fillOpacity="0.12"
                      />
                      <path
                        d="M0 130 C 50 118, 80 110, 120 96 C 160 80, 190 74, 220 84 C 250 92, 280 106, 320 92 C 350 82, 380 54, 420 38"
                        stroke="#5b8cff"
                        strokeWidth="3"
                        fill="none"
                      />
                    </svg>
                  </div>
                </ChartCard>

                <ChartCard
                  title="Prediction mix"
                  subtitle="Probabilities by outcome"
                  className="dashboard-card"
                >
                  <div className="space-y-4">
                    {[
                      { label: "Expansion", value: 72, color: "#5b8cff" },
                      { label: "Stability", value: 58, color: "#18a37f" },
                      { label: "Risk", value: 31, color: "#f2a93b" },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="mb-2 flex items-center justify-between text-sm">
                          <span className="text-textSecondary">
                            {item.label}
                          </span>
                          <span className="font-semibold text-textPrimary">
                            {item.value}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-background">
                          <div
                            className="h-2 rounded-full"
                            style={{
                              width: `${item.value}%`,
                              backgroundColor: item.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </ChartCard>
              </div>

              <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
                <ActivityTable />
                <div className="space-y-4">
                  <RecentInsights />
                  <div className="rounded-[24px] border border-border/80 bg-surface p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-base font-semibold text-textPrimary">
                          Automation status
                        </p>
                        <p className="mt-1 text-sm text-textSecondary">
                          Operational health
                        </p>
                      </div>
                      <div className="rounded-full border border-border bg-background px-3 py-1 text-sm font-medium text-textSecondary">
                        Live
                      </div>
                    </div>

                    <div className="mt-5 space-y-4">
                      {[
                        { label: "Routing rules", value: "97%", icon: Cpu },
                        {
                          label: "Forecasting",
                          value: "88%",
                          icon: TrendingUp,
                        },
                        {
                          label: "Narrative generation",
                          value: "91%",
                          icon: Sparkles,
                        },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className="flex items-center justify-between rounded-2xl border border-border/80 bg-background/80 px-4 py-3"
                          >
                            <div className="flex items-center gap-3">
                              <div className="rounded-2xl bg-accent/10 p-2 text-accent">
                                <Icon size={16} />
                              </div>
                              <span className="text-sm font-medium text-textPrimary">
                                {item.label}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-sm font-semibold text-textPrimary">
                              {item.value}
                              <ArrowUpRight size={15} className="text-accent" />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
