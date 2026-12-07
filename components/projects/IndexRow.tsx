import { ArrowRight, Github } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/lib/types";

export function IndexRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const numeral = String(index + 1).padStart(2, "0");

  return (
    <article className="index-row group grid grid-cols-[auto_1fr] items-start gap-x-5 border-t border-border py-7 transition-colors duration-300 hover:bg-panel sm:gap-x-8 sm:px-4 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:py-8">
      <Link
        href={`/projects/${project.slug}`}
        aria-hidden="true"
        tabIndex={-1}
        className="index-numeral font-mono text-6xl font-extrabold leading-none tracking-tighter sm:text-7xl md:text-8xl"
      >
        {numeral}
      </Link>

      <div className="min-w-0">
        <Link href={`/projects/${project.slug}`} className="block">
          <h2 className="font-mono text-lg font-bold uppercase leading-tight tracking-tight text-white transition group-hover:text-accent sm:text-2xl md:text-[1.65rem]">
            {project.title}{" "}
            <span className="font-normal normal-case text-muted">
              — {project.subtitle}
            </span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary">
            {project.description}
          </p>
        </Link>
        <p className="mt-3 font-mono text-xs leading-relaxed text-muted sm:text-sm">
          {project.tags.join(" · ")}
        </p>
      </div>

      <div className="col-span-2 mt-4 flex flex-wrap items-center justify-between gap-4 md:col-span-1 md:mt-0 md:flex-col md:items-end md:justify-center md:gap-3">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-accent">
          {project.metric}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-button border border-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary transition hover:border-accent/40 hover:text-white"
            aria-label={`${project.title} GitHub repository`}
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            Repo
          </a>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-white transition hover:text-accent"
          >
            Case study
            <ArrowRight
              className="h-4 w-4 transition duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
