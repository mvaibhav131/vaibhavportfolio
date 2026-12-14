import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FilterChips } from "@/components/ui/FilterChips";
import { Reveal } from "@/components/ui/Reveal";
import { Container, PageHeader } from "@/components/ui/Section";
import { Seo } from "@/components/ui/Seo";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import type { ProjectKind } from "@/data/types";
import { ProjectExplorer } from "./ProjectExplorer";

type Filter = "all" | ProjectKind;

const options: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "client", label: "Client work" },
  { id: "personal", label: "Personal" },
];

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all" ? projects : projects.filter((project) => project.kind === filter);

  return (
    <>
      <Seo
        title="Projects"
        path="/projects"
        description="Client and personal projects by Vaibhav More — TypeScript, Azure and AWS, Bamboo pipelines, React, Node.js and AI tooling."
      />
      <PageHeader
        eyebrow="Projects"
        title="Things I've designed, built and shipped"
        description="Client platforms and personal builds — tap a project to see the story, the stack and the live link."
      />
      <Container className="pb-8">
        <FilterChips
          label="Project type"
          value={filter}
          onChange={setFilter}
          options={options.map((option) => ({
            ...option,
            count:
              option.id === "all"
                ? projects.length
                : projects.filter((project) => project.kind === option.id).length,
          }))}
        />

        <div key={filter} className="mt-8">
          <ProjectExplorer items={visible} />
        </div>

        <Reveal className="mt-12 flex justify-center">
          <Button
            href={`https://github.com/${profile.github}`}
            variant="secondary"
            size="lg"
          >
            More on GitHub
            <ArrowUpRight className="size-4" aria-hidden />
          </Button>
        </Reveal>
      </Container>
    </>
  );
}
