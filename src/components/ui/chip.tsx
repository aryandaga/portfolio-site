import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ChipProps = {
  children: ReactNode;
  className?: string;
  /** Emphasized variant uses the brand accent (for metrics/badges). */
  accent?: boolean;
};

/**
 * Small pill used for tech-stack tags and badges. Kept dependency-free
 * (no shadcn Badge) so it stays trivial and reusable across sections.
 */
export function Chip({ children, className, accent = false }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        accent
          ? "border-brand/30 bg-brand/10 text-brand"
          : "border-border bg-muted/40 text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}
