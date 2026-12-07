import type { Metadata } from "next";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getProjectTags, projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Bento gallery and technical case studies for Ashmeet Singh's backend and AI systems.",
};

export default function ProjectsPage() {
  return (
    <div className="container-page pb-24 pt-28 md:pb-28 md:pt-32">
      <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_0.75fr] lg:items-end">
        <div>
          <SectionLabel>{"//"} Selected Systems</SectionLabel>
          <h1 className="font-editorial mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Projects
          </h1>
        </div>
        <p className="max-w-xl text-sm leading-[1.8] text-secondary lg:justify-self-end">
          Technical case studies across conversational AI workflows, AI security
          pipelines, and distributed market-data architecture.
        </p>
      </div>
      <ProjectFilter projects={projects} tags={getProjectTags()} />
    </div>
  );
}
