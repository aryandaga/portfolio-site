import data from "@/data/portfolio.content.json";

/**
 * Single source of truth for all portfolio copy.
 * Every section reads from here, so updating the JSON updates the whole site.
 * `Content` is inferred from the data so the types never drift from the source.
 */
export const content = data;
export type Content = typeof data;

/**
 * Explicit project shape. The raw JSON infers a union (link keys differ per
 * project: some have `demo`, one has `paper`), which is awkward to consume in
 * components — so we normalize to one optional-rich type and cast once here.
 */
export type Project = {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  featured?: boolean;
  isResearch?: boolean;
  description: string;
  highlights: string[];
  stack: string[];
  links: { github?: string; demo?: string; paper?: string };
  metric?: { label: string; from: string; to: string };
  badges?: string[];
};

export const projects = content.projects as unknown as Project[];

export type Experience = Content["experience"][number];
export type SkillGroup = Content["skills"][number];
export type Stat = Content["stats"][number];
