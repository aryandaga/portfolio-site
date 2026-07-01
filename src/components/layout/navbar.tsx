"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/icons/brand";
import { content } from "@/lib/content";

const { identity, contact } = content;

/**
 * Section links. Add an entry here as each section ships — the nav and the
 * scroll-spy observer both derive from this list, so nothing links to a
 * section that doesn't exist yet.
 */
const NAV_ITEMS: { id: string; label: string }[] = [
  { id: "projects", label: "Projects" },
];

const MONOGRAM = identity.name
  .split(" ")
  .map((w) => w[0])
  .join("");

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Blur/border the bar once the user scrolls past the hero fold.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: highlight the link for whichever section owns the viewport.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      style={scrolled ? { backgroundColor: "oklch(0.15 0.008 250 / 0.72)" } : undefined}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-border backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        {/* Brand */}
        <a
          href="#hero"
          className="group flex items-center gap-2 font-mono text-sm font-semibold tracking-tight"
          aria-label={`${identity.name} — home`}
        >
          <span className="grid size-8 place-items-center rounded-lg border border-border bg-card/60 text-brand transition-colors group-hover:border-brand/50">
            {MONOGRAM}
          </span>
          <span className="hidden text-foreground sm:inline">{identity.name}</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm transition-colors",
                active === id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-1 md:flex">
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className={cn(
              buttonVariants({ size: "icon", variant: "ghost" }),
              "text-muted-foreground hover:text-foreground",
            )}
          >
            <GithubIcon className="size-[18px]" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className={cn(
              buttonVariants({ size: "icon", variant: "ghost" }),
              "text-muted-foreground hover:text-foreground",
            )}
          >
            <LinkedinIcon className="size-[18px]" />
          </a>
          <a
            href={contact.resume}
            download
            className={cn(buttonVariants({ size: "sm" }), "ml-1 h-9 px-4")}
          >
            Resume
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className={cn(
            buttonVariants({ size: "icon", variant: "ghost" }),
            "md:hidden",
          )}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          style={{ backgroundColor: "oklch(0.15 0.008 250 / 0.94)" }}
          className="border-t border-border backdrop-blur-xl md:hidden"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-6 py-4">
            {NAV_ITEMS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {label}
              </a>
            ))}
            <a
              href={contact.resume}
              download
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ size: "sm" }), "mt-2 h-10")}
            >
              Resume
            </a>
            <div className="mt-3 flex items-center gap-2 px-1">
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className={cn(
                  buttonVariants({ size: "icon", variant: "ghost" }),
                  "text-muted-foreground hover:text-foreground",
                )}
              >
                <GithubIcon className="size-[18px]" />
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className={cn(
                  buttonVariants({ size: "icon", variant: "ghost" }),
                  "text-muted-foreground hover:text-foreground",
                )}
              >
                <LinkedinIcon className="size-[18px]" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
