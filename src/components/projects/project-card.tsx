import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand";
import { Chip } from "@/components/ui/chip";
import type { Project } from "@/lib/content";

const isUrl = (v?: string) => !!v && v.startsWith("http");

export function ProjectCard({ project }: { project: Project }) {
  const { name, subtitle, category, description, highlights, stack, links, metric, badges } =
    project;

  const paper = isUrl(links.paper) ? links.paper : undefined;
  const demo = isUrl(links.demo) ? links.demo : undefined;
  const secondary = paper
    ? { href: paper!, label: "Paper" }
    : demo
      ? { href: demo!, label: "Live demo" }
      : undefined;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:bg-card/70 hover:shadow-xl hover:shadow-brand/5">
      {/* Hover glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 glow-brand"
      />

      {/* Header: category + badges */}
      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-xs tracking-tight text-brand">{category}</span>
        {badges && badges.length > 0 && (
          <div className="flex flex-wrap justify-end gap-1.5">
            {badges.map((b) => (
              <Chip key={b} accent className="whitespace-nowrap">
                {b}
              </Chip>
            ))}
          </div>
        )}
      </div>

      {/* Title */}
      <h3 className="mt-4 text-xl font-semibold tracking-tight">{name}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>

      {/* Metric callout */}
      {metric && (
        <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-lg border border-brand/25 bg-brand/10 px-3 py-1.5 font-mono text-sm text-brand">
          <span className="text-muted-foreground/80">{metric.from}</span>
          <ArrowUpRight className="size-3.5" />
          <span className="font-semibold">{metric.to}</span>
          <span className="text-xs text-muted-foreground">{metric.label}</span>
        </div>
      )}

      {/* Highlights */}
      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
        {highlights.map((h) => (
          <li key={h} className="flex gap-2.5">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-brand/70" />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      {/* Stack */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>

      {/* Links — only render real URLs, never TBD */}
      <div className="mt-6 flex items-center gap-4 border-t border-border/60 pt-4 text-sm">
        {isUrl(links.github) && (
          <a
            href={links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <GithubIcon className="size-4" />
            Code
          </a>
        )}
        {secondary && (
          <a
            href={secondary.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <ExternalLink className="size-4" />
            {secondary.label}
          </a>
        )}
      </div>

      <span className="sr-only">{description}</span>
    </article>
  );
}
