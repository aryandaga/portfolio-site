import { Section, SectionHeading } from "@/components/section";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/lib/content";

const featured = projects.filter((p) => p.featured);

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        index="01"
        eyebrow="Selected work"
        title="Projects that ship AI"
        description="From reinforcement-learning research to multilingual voice assistants and citation-grounded RAG — systems built end to end, not demos."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {featured.map((project, i) => (
          <ScrollReveal key={project.id} delay={i * 0.08}>
            <ProjectCard project={project} />
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
