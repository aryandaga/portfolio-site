"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export type TerminalLine = {
  kind: "command" | "output" | "comment";
  text: string;
};

type TerminalProps = {
  lines: TerminalLine[];
  className?: string;
};

const PROMPT = "›";

const STYLES: Record<TerminalLine["kind"], string> = {
  command: "text-foreground",
  output: "text-brand",
  comment: "text-muted-foreground",
};

/**
 * A compact faux terminal that types each line out character by character,
 * then holds. Reduced-motion users get the fully-rendered block immediately.
 * Purely decorative content lives in `lines` so the component stays reusable.
 */
export function Terminal({ lines, className }: TerminalProps) {
  const reduce = useReducedMotion();
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const done = lineIndex >= lines.length;

  useEffect(() => {
    if (reduce || done) return;

    const current = lines[lineIndex].text;

    if (charIndex < current.length) {
      const variance = lines[lineIndex].kind === "command" ? 38 : 12;
      const timer = setTimeout(() => setCharIndex((c) => c + 1), variance);
      return () => clearTimeout(timer);
    }

    const pause = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, 360);
    return () => clearTimeout(pause);
  }, [charIndex, lineIndex, lines, reduce, done]);

  const visible = reduce ? lines.length : lineIndex + (done ? 0 : 1);

  return (
    <div
      className={`overflow-hidden rounded-xl border border-border bg-card/60 font-mono text-[13px] shadow-2xl shadow-black/40 backdrop-blur-sm ${className ?? ""}`}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-border/80 bg-muted/40 px-4 py-2.5">
        <span className="size-3 rounded-full bg-red-500/80" />
        <span className="size-3 rounded-full bg-yellow-500/80" />
        <span className="size-3 rounded-full bg-green-500/80" />
        <span className="ml-2 text-xs text-muted-foreground">aryan@portfolio: ~</span>
      </div>

      {/* Body */}
      <div className="space-y-1.5 p-4 leading-relaxed">
        {lines.slice(0, visible).map((line, i) => {
          const isActive = !reduce && i === lineIndex && !done;
          const text = isActive ? line.text.slice(0, charIndex) : line.text;
          return (
            <div key={i} className="flex gap-2">
              {line.kind === "command" && (
                <span className="select-none text-brand">{PROMPT}</span>
              )}
              <span className={STYLES[line.kind]}>
                {text}
                {isActive && (
                  <span className="ml-0.5 inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-brand" />
                )}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
