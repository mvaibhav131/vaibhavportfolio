import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { featuredProjects, projects } from "@/data/projects";
import { ProjectExplorer } from "@/features/projects/ProjectExplorer";

export function FeaturedProjects() {
  return (
    <Section id="work">
      <SectionHeading
        eyebrow="Selected work"
        title="Products I've helped build"
        description="A few of the projects I'm proudest of: research funding, trading signals, streaming and energy platforms — for real clients and for myself."
      />
      <Reveal>
        <ProjectExplorer
          items={featuredProjects}
          showMore={false}
          footer={
            <Button href="/projects" variant="secondary" className="w-full">
              Browse all {projects.length} projects
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          }
        />
      </Reveal>
    </Section>
  );
}
