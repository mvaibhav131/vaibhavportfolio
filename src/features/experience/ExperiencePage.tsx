import { useState } from "react";
import { FilterChips } from "@/components/ui/FilterChips";
import { Reveal } from "@/components/ui/Reveal";
import { Container, PageHeader } from "@/components/ui/Section";
import { Seo } from "@/components/ui/Seo";
import { experience } from "@/data/experience";
import type { ExperienceKind } from "@/data/types";
import { ExperienceCard } from "./ExperienceCard";

const filters: { id: ExperienceKind; label: string }[] = [
  { id: "work", label: "Work" },
  { id: "internship", label: "Internships" },
  { id: "volunteer", label: "Volunteering" },
];

export default function ExperiencePage() {
  const [kind, setKind] = useState<ExperienceKind>("work");
  const items = experience.filter((item) => item.kind === kind);

  return (
    <>
      <Seo
        title="Experience"
        path="/experience"
        description="Professional experience of Vaibhav More across Kerv Digital, Esyasoft, GrowthPal and Cognizant, plus internships and volunteering."
      />
      <PageHeader
        eyebrow="Experience"
        title="Where I've worked and what I've shipped"
        description="Full-stack engineering, architecture and technical leadership — with an AI-first workflow. TypeScript across the stack, delivered on Azure and AWS."
      />
      <Container className="pb-8">
        <FilterChips
          label="Experience type"
          value={kind}
          onChange={setKind}
          options={filters.map((filter) => ({
            ...filter,
            count: experience.filter((item) => item.kind === filter.id).length,
          }))}
        />

        <ol className="relative mt-8 space-y-5 md:ml-4 md:border-l md:border-dashed md:border-border md:pl-10">
          {items.map((item, index) => (
            <li key={item.id} className="relative">
              <span
                className="absolute top-8 -left-[3.1rem] hidden size-3 rounded-full bg-gradient-accent ring-4 ring-bg md:block"
                aria-hidden
              />
              <Reveal delay={Math.min(index, 3) * 0.05}>
                <ExperienceCard
                  item={item}
                  defaultOpen={kind === "work" && index === 0}
                />
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
