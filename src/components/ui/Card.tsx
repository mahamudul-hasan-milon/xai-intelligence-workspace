import { cn } from "@/lib/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-surface p-6 shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md focus-within:border-accent/70 focus-within:ring-2 focus-within:ring-accent/20",
        className,
      )}
    >
      {children}
    </div>
  );
}
