import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/motion/scroll-reveal";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

/** Consistent vertical rhythm + max width + scroll anchor for every section. */
export function Section({ id, children, className }: SectionProps) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-24 sm:py-32", className)}>
      <div className="mx-auto w-full max-w-6xl px-6">{children}</div>
    </section>
  );
}

type SectionHeadingProps = {
  /** Two-digit index, e.g. "02". */
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
};

/** Shared heading treatment: mono index + eyebrow, then a large title. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <ScrollReveal className="mb-12 max-w-2xl">
      <div className="flex items-center gap-3 font-mono text-sm text-brand">
        <span className="text-muted-foreground">{index}</span>
        <span className="h-px w-8 bg-border" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-gradient sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
