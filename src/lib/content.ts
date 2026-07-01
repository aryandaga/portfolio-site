import data from "@/data/portfolio.content.json";

/**
 * Single source of truth for all portfolio copy.
 * Every section reads from here, so updating the JSON updates the whole site.
 * `Content` is inferred from the data so the types never drift from the source.
 */
export const content = data;
export type Content = typeof data;

export type Project = Content["projects"][number];
export type Experience = Content["experience"][number];
export type SkillGroup = Content["skills"][number];
export type Stat = Content["stats"][number];
