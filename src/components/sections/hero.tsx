"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand";
import { cn } from "@/lib/utils";
import { Counter } from "@/components/motion/counter";
import { Terminal, type TerminalLine } from "@/components/hero/terminal";
import { content } from "@/lib/content";
import { EASE_OUT } from "@/lib/motion";

const { identity, contact, stats } = content;

const TERMINAL_LINES: TerminalLine[] = [
  { kind: "command", text: "whoami" },
  { kind: "output", text: `${identity.name} — ${identity.title}` },
  { kind: "command", text: "cat focus.txt" },
  { kind: "output", text: "Agentic AI · LLMs · RAG · Multi-agent systems" },
  { kind: "command", text: "ls projects/" },
  { kind: "comment", text: "grant-pilot  krishi-hal  katha-ai  fake-news-rl" },
  { kind: "command", text: "status --availability" },
  { kind: "output", text: "open to AI/ML roles  ✓" },
];

const SOCIALS = [
  { href: contact.github, label: "GitHub", icon: GithubIcon },
  { href: contact.linkedin, label: "LinkedIn", icon: LinkedinIcon },
  { href: `mailto:${contact.email}`, label: "Email", icon: Mail },
];

export function Hero() {
  const reduce = useReducedMotion();

  // Mount-time stagger for above-the-fold content (it's already in view).
  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.08, delayChildren: 0.05 },
    },
  };
  const item = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: EASE_OUT },
    },
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-svh items-center overflow-hidden"
    >
      {/* Ambient background layers */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid" />
      <div aria-hidden className="pointer-events-none absolute inset-0 glow-brand" />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Left: pitch */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-brand" />
              </span>
              {identity.availability}
            </span>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 font-mono text-sm tracking-tight text-brand"
          >
            AI · Agentic Systems Engineer
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-3 text-5xl font-semibold tracking-tight text-gradient sm:text-6xl lg:text-7xl"
          >
            {identity.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            {identity.headline}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className={cn(
                buttonVariants({ size: "lg" }),
                "group/cta h-11 gap-2 px-5 text-sm",
              )}
            >
              View Projects
              <ArrowRight className="size-4 transition-transform group-hover/cta:translate-x-0.5" />
            </a>
            <a
              href={contact.resume}
              download
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "h-11 gap-2 px-5 text-sm",
              )}
            >
              <Download className="size-4" />
              Resume
            </a>
            <div className="ml-1 flex items-center gap-1">
              {SOCIALS.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className={cn(
                    buttonVariants({ size: "icon-lg", variant: "ghost" }),
                    "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="size-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Stats */}
          <motion.dl
            variants={item}
            className="mt-12 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="border-l border-border pl-4">
                <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-1 text-xs leading-snug text-muted-foreground">
                  {stat.label}
                </dt>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Right: terminal */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT }}
          className="w-full"
        >
          <Terminal lines={TERMINAL_LINES} />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute inset-x-0 bottom-6 mx-auto flex w-fit flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="h-8 w-px bg-gradient-to-b from-border to-transparent" />
      </motion.div>
    </section>
  );
}
