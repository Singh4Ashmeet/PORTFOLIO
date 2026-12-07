import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { MotionReveal } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TechTag } from "@/components/ui/TechTag";
import { projects } from "@/lib/data";
import type { CaseStudy, Project } from "@/lib/types";

function MetaCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-t border-border px-0 py-5 sm:border-l sm:border-t-0 sm:px-5 sm:first:border-l-0 sm:first:pl-0">
      <p className="mono-label">{label}</p>
      <p className="mt-2 font-mono text-sm leading-relaxed text-white">
        {value}
      </p>
    </div>
  );
}

export function CaseStudyLayout({
  project,
  caseStudy,
}: {
  project: Project;
  caseStudy: CaseStudy;
}) {
  const index = Math.max(
    projects.findIndex((item) => item.slug === project.slug),
    0,
  );
  const numeral = String(index + 1).padStart(2, "0");
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="case-study-page container-page section-y pt-28 md:pt-32">
      <MotionReveal>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-secondary transition hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" /> All projects
        </Link>

        <header className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-4 sm:gap-x-10">
          <span
            aria-hidden="true"
            className="font-mono text-6xl font-extrabold leading-[0.85] tracking-tighter text-accent sm:text-7xl md:text-8xl"
          >
            {numeral}
          </span>
          <div className="min-w-0 pb-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              {"//"} Case Study · {project.timeline}
            </p>
            <h1 className="font-editorial mt-2 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
              {project.subtitle}
            </p>
          </div>
        </header>

        <div className="mt-10 border-y border-border sm:grid sm:grid-cols-3">
          <MetaCell label="role" value={project.role} />
          <MetaCell label="timeline" value={project.timeline} />
          <MetaCell label="domain" value={project.metric} />
        </div>

        <ProjectPreview
          project={project}
          variant="full"
          priority
          className="mt-10 aspect-[16/9] w-full"
        />
      </MotionReveal>

      <div className="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-16">
        <MotionReveal className="grid gap-14">
          <section>
            <SectionLabel>{"//"} 01 · Overview &amp; Problem</SectionLabel>
            <p className="mt-4 max-w-3xl text-base leading-[1.85] text-white">
              {project.description}
            </p>
            <p className="mt-4 max-w-3xl text-base leading-[1.85] text-secondary">
              {caseStudy.problem}
            </p>
          </section>

          <section className="border-t border-border pt-10">
            <SectionLabel>{"//"} 02 · Proposed Solution</SectionLabel>
            <p className="mt-4 max-w-3xl text-base leading-[1.85] text-secondary">
              {caseStudy.solution}
            </p>
          </section>

          <section className="border-t border-border pt-10">
            <SectionLabel>{"//"} 03 · My Contribution</SectionLabel>
            <ul className="mt-4 grid max-w-3xl gap-3">
              {caseStudy.contribution.map((item) => (
                <li
                  key={item}
                  className="border-l border-accent/60 pl-4 text-sm leading-[1.8] text-secondary md:text-base"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-border pt-10">
            <SectionLabel>{"//"} 04 · System Architecture</SectionLabel>
            <ArchitectureDiagram
              slug={project.slug}
              architecture={caseStudy.architecture}
            />
            <ul className="mt-6 grid gap-3">
              {caseStudy.architecture.map((item) => (
                <li
                  key={item}
                  className="border-l border-white/25 pl-4 text-sm leading-[1.8] text-secondary"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-border pt-10">
            <SectionLabel>{"//"} 05 · Key Features &amp; Outcomes</SectionLabel>
            <div className="mt-3 max-w-3xl">
              {project.outcomes.map((outcome) => (
                <p
                  key={outcome}
                  className="border-b border-border py-4 text-sm leading-[1.8] text-white md:text-base"
                >
                  <span className="mr-3 font-mono font-bold text-accent">
                    +
                  </span>
                  {outcome}
                </p>
              ))}
            </div>
          </section>

          <section className="border-t border-border pt-10">
            <SectionLabel>{"//"} 06 · Implementation Challenges</SectionLabel>
            <div className="mt-3 max-w-3xl">
              {caseStudy.challenges.map((challenge) => (
                <p
                  key={challenge}
                  className="border-b border-border py-4 text-sm leading-[1.85] text-secondary"
                >
                  {challenge}
                </p>
              ))}
            </div>
          </section>

          <section className="border-t border-border pt-10">
            <SectionLabel>{"//"} 07 · Engineering Decisions</SectionLabel>
            <div className="mt-3 max-w-3xl">
              {caseStudy.decisions.map((item) => (
                <p
                  key={item}
                  className="border-b border-border py-4 text-sm leading-[1.85] text-secondary"
                >
                  {item}
                </p>
              ))}
            </div>
          </section>

          <section className="border-t border-border pt-10">
            <SectionLabel>{"//"} 08 · Interface Snapshot</SectionLabel>
            <pre className="mt-4 overflow-x-auto rounded-panel border border-white/10 bg-panel p-6 font-mono text-xs leading-7 text-secondary">
              <code>{caseStudy.codeSnippet}</code>
            </pre>
          </section>
        </MotionReveal>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <MotionReveal className="editorial-card p-6">
            <SectionLabel>Technology Stack</SectionLabel>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <TechTag key={tag}>{tag}</TechTag>
              ))}
            </div>

            <div className="mt-8 border-t border-border pt-5">
              <SectionLabel>Links</SectionLabel>
              <div className="mt-4 grid gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-between rounded-button bg-white px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent hover:text-background"
                >
                  View on GitHub
                  <Github className="h-4 w-4" aria-hidden="true" />
                </a>
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-between rounded-button border border-white/20 px-5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-accent hover:text-accent"
                  >
                    Live Deployment
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-5">
              <SectionLabel>Summary</SectionLabel>
              <p className="mt-3 text-sm leading-[1.8] text-secondary">
                {project.description}
              </p>
            </div>
          </MotionReveal>
        </aside>
      </div>

      <nav
        aria-label="More projects"
        className="mt-16 flex items-center justify-between gap-4 border-t border-border pt-6 font-mono text-[12px] uppercase tracking-[0.14em]"
      >
        <Link
          href={`/projects/${previous.slug}`}
          className="group inline-flex items-center gap-2 text-secondary transition hover:text-white"
        >
          <ArrowLeft
            className="h-4 w-4 text-accent transition group-hover:-translate-x-1"
            aria-hidden="true"
          />
          {String(projects.indexOf(previous) + 1).padStart(2, "0")}{" "}
          {previous.title}
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          className="group inline-flex items-center gap-2 text-secondary transition hover:text-white"
        >
          {String(projects.indexOf(next) + 1).padStart(2, "0")} {next.title}
          <ArrowRight
            className="h-4 w-4 text-accent transition group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </nav>
    </article>
  );
}
