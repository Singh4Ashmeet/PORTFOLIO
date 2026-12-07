import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BentoProjectCard } from "@/components/projects/BentoProjectCard";
import { MotionReveal } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getFeaturedProjects, profile } from "@/lib/data";

export function FeaturedProjects() {
  const featuredProjects = getFeaturedProjects();

  return (
    <section
      id="featured-projects"
      className="section-y relative border-b border-border"
    >
      <div className="container-page">
        <MotionReveal className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <SectionLabel>{profile.featured.label}</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
              {profile.featured.title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-[1.8] text-secondary">
              {profile.featured.description}
            </p>
          </div>
          <Link
            href="/projects"
            className="trace-link w-fit font-mono text-[12px] uppercase tracking-[0.16em] text-white"
          >
            All projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </MotionReveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <BentoProjectCard
              key={project.slug}
              project={project}
              index={index}
              featuredLayout
            />
          ))}
        </div>
      </div>
    </section>
  );
}
