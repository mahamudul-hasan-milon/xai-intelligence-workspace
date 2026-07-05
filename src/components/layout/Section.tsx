import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionElement =
  | "section"
  | "div"
  | "main"
  | "article"
  | "header"
  | "footer"
  | "aside";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  className?: string;
  as?: SectionElement;
}

export function Section({
  children,
  className,
  as = "section",
  ...props
}: SectionProps) {
  const Component = as;

  return (
    <Component className={cn("py-16 sm:py-20 lg:py-24", className)} {...props}>
      {children}
    </Component>
  );
}
