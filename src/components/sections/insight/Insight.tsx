"use client";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { InsightStage } from "./InsightStage";
import { InsightTimeline } from "./InsightTimeline";

export function Insight() {
  return (
    <Section className="border-t border-border/80 bg-background">
      <Container>
        <InsightStage
          id="insight-flow"
          eyebrow="Interactive Insight Flow"
          title="From raw data to structured intelligence"
          description="Follow the journey from fragmented inputs to useful judgment, clear insight, and confident action."
        >
          <InsightTimeline />
        </InsightStage>
      </Container>
    </Section>
  );
}
