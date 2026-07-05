import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";

export function Footer() {
  return (
    <footer className="border-t border-border/80 bg-[linear-gradient(180deg,_rgba(255,255,255,0.98),_rgba(248,250,255,0.96))]">
      <Container className="flex flex-col gap-8 py-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-accent">
            XAI
          </p>
          <p className="mt-3 text-lg font-semibold text-textPrimary">
            Intelligence Workspace
          </p>
          <p className="mt-2 text-sm leading-7 text-textSecondary">
            A calm, product-led interface for turning complex signals into
            trustworthy action.
          </p>
        </div>

        <div className="flex flex-col gap-8 sm:flex-row sm:gap-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-textSecondary">
              Quick Links
            </p>
            <div className="mt-4 space-y-2 text-sm text-textSecondary">
              <Link
                href="https://github.com/mahamudul-hasan-milon/xai-intelligence-workspace"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 transition-colors duration-200 hover:text-textPrimary"
              >
                GitHub
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/"
                className="flex items-center gap-2 transition-colors duration-200 hover:text-textPrimary"
              >
                Live Demo
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/"
                className="flex items-center gap-2 transition-colors duration-200 hover:text-textPrimary"
              >
                Documentation
                <ArrowUpRight size={14} />
              </Link>
              <Link
                href="mailto:hello@xaiworkspace.com"
                className="transition-colors duration-200 hover:text-textPrimary"
              >
                Contact
              </Link>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-textSecondary">
              Technology
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm text-textSecondary">
              {[
                "Next.js",
                "TypeScript",
                "Tailwind CSS",
                "GSAP",
                "Framer Motion",
                "Three.js",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border/80 bg-background/70 px-3 py-1.5"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-border/70">
        <Container className="flex flex-col gap-2 py-4 text-sm text-textSecondary sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 XAI Intelligence Workspace</p>
          <p>Built for thoughtful product experiences.</p>
        </Container>
      </div>
    </footer>
  );
}
