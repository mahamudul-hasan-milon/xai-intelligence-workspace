import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <Container className="flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-textPrimary">
            XAI Intelligence Workspace
          </p>
          <p className="mt-1 text-sm text-textSecondary">
            Designing the foundation for intelligent products.
          </p>
        </div>
        <div className="flex items-center gap-6 text-sm text-textSecondary">
          <Link
            href="#about"
            className="transition-colors hover:text-textPrimary"
          >
            About
          </Link>
          <Link
            href="#contact"
            className="transition-colors hover:text-textPrimary"
          >
            Contact
          </Link>
        </div>
      </Container>
    </footer>
  );
}
