"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Github,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { TechTag } from "@/components/ui/TechTag";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

function EditorialProjectLinks({ project }: { project: Project }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-3.5">
      <Link
        href={`/projects/${project.slug}`}
        className="inline-flex min-h-11 items-center gap-2.5 rounded-button bg-white px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent hover:text-background"
      >
        View Case Study
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </Link>
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center gap-2 rounded-button border border-white/20 px-5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-accent hover:text-accent"
      >
        <Github className="h-3.5 w-3.5" aria-hidden="true" />
        GitHub
      </a>
      {project.demoUrl ? (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-button border border-white/20 px-5 font-mono text-[11px] uppercase tracking-[0.14em] text-secondary transition hover:border-white/50 hover:text-white"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          Live Demo
        </a>
      ) : null}
    </div>
  );
}

function EditorialProjectRow({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const numeral = String(index + 1).padStart(2, "0");
  const layoutVariant = index % 3;

  if (layoutVariant === 2) {
    return (
      <motion.article
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="group border-t border-border pt-14"
      >
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-4xl font-extrabold tracking-tighter text-accent md:text-5xl">
                {numeral}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                {project.timeline} · {project.metric}
              </span>
            </div>
            <Link href={`/projects/${project.slug}`} className="mt-3 block">
              <h2 className="font-editorial text-3xl font-semibold tracking-tight text-white transition group-hover:text-accent md:text-5xl">
                {project.title}{" "}
                <span className="font-sans text-lg font-normal text-secondary">
                  — {project.subtitle}
                </span>
              </h2>
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 lg:justify-end">
            {project.tags.map((tag) => (
              <TechTag key={tag}>{tag}</TechTag>
            ))}
          </div>
        </div>

        <Link
          href={`/projects/${project.slug}`}
          aria-label={`View ${project.title} case study`}
          className="mt-8 block"
        >
          <ProjectPreview
            project={project}
            className="aspect-[16/9] max-h-[520px] w-full"
          />
        </Link>

        <div className="mt-7 grid gap-6 lg:grid-cols-[1.2fr_auto] lg:items-center">
          <p className="max-w-2xl text-sm leading-[1.85] text-secondary md:text-base">
            {project.description}
          </p>
          <EditorialProjectLinks project={project} />
        </div>
      </motion.article>
    );
  }

  const imageFirst = layoutVariant === 1;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group grid items-center gap-10 lg:gap-12",
        index > 0 && "border-t border-border pt-14",
        imageFirst ? "lg:grid-cols-[7fr_5fr]" : "lg:grid-cols-[5fr_7fr]",
      )}
    >
      <div className={imageFirst ? "order-1 lg:order-2" : ""}>
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-4xl font-extrabold tracking-tighter text-accent md:text-5xl">
            {numeral}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            {project.timeline} · {project.metric}
          </span>
        </div>

        <Link href={`/projects/${project.slug}`} className="mt-3 block">
          <h2 className="font-editorial text-3xl font-semibold tracking-tight text-white transition group-hover:text-accent md:text-4xl">
            {project.title}
          </h2>
          <p className="mt-1 font-mono text-sm text-secondary">
            {project.subtitle}
          </p>
        </Link>

        <p className="mt-4 text-sm leading-[1.85] text-secondary md:text-base">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <TechTag key={tag}>{tag}</TechTag>
          ))}
        </div>

        <EditorialProjectLinks project={project} />
      </div>

      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.title} case study`}
        className={cn("block", imageFirst ? "order-2 lg:order-1" : "")}
      >
        <ProjectPreview
          project={project}
          priority={index === 0}
          className="aspect-[16/9] w-full"
        />
      </Link>
    </motion.article>
  );
}

export function ProjectFilter({
  projects,
  tags,
}: {
  projects: Project[];
  tags: string[];
}) {
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [sort, setSort] = useState<"featured" | "newest" | "title">("featured");

  const visibleProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return projects
      .filter((project) => {
        const matchesQuery =
          normalizedQuery.length === 0 ||
          [
            project.title,
            project.subtitle,
            project.description,
            project.metric,
            ...project.tags,
          ]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery);

        const matchesTags =
          activeTags.length === 0 ||
          activeTags.every((tag) =>
            project.tags.some((projectTag) => projectTag === tag),
          );

        return matchesQuery && matchesTags;
      })
      .sort((a, b) => {
        if (sort === "title") {
          return a.title.localeCompare(b.title);
        }
        if (sort === "newest") {
          return Number(b.timeline) - Number(a.timeline) || a.id - b.id;
        }
        return a.id - b.id;
      });
  }, [activeTags, projects, query, sort]);

  function toggleTag(tag: string) {
    setActiveTags((current) =>
      current.includes(tag)
        ? current.filter((item) => item !== tag)
        : [...current, tag],
    );
  }

  const hasFilters = query.trim().length > 0 || activeTags.length > 0;

  function clearFilters() {
    setQuery("");
    setActiveTags([]);
  }

  return (
    <div>
      <div className="mb-10 grid min-w-0 gap-5 border-y border-border py-7 lg:grid-cols-[minmax(240px,1fr)_2fr_220px] lg:items-start">
        <label className="relative block min-w-0">
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Search projects
          </span>
          <span className="focus-trace relative block rounded-panel">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-accent"
              aria-hidden="true"
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by stack or name..."
              className="h-12 w-full rounded-panel bg-transparent pl-11 pr-4 text-sm text-white outline-none placeholder:text-muted"
              type="search"
            />
          </span>
        </label>

        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Filter by stack
            </p>
            <button
              type="button"
              onClick={clearFilters}
              disabled={!hasFilters}
              className="trace-link font-mono text-[11px] uppercase tracking-[0.12em] text-accent disabled:pointer-events-none disabled:text-muted/50"
            >
              Clear filters
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div
            className="flex min-w-0 flex-wrap gap-2"
            aria-label="Technology filters"
          >
            {tags.map((tag) => {
              const active = activeTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={cn(
                    "min-h-10 rounded-button border px-3.5 font-mono text-[11px] tracking-[0.04em] transition",
                    active
                      ? "border-accent bg-accent font-semibold text-background"
                      : "border-white/10 bg-surface/60 text-secondary hover:border-accent/50 hover:text-white",
                  )}
                  aria-pressed={active}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <label className="relative min-w-0">
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Sort projects
          </span>
          <span className="focus-trace relative block rounded-panel">
            <SlidersHorizontal
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-accent"
              aria-hidden="true"
            />
            <select
              value={sort}
              onChange={(event) =>
                setSort(event.target.value as "featured" | "newest" | "title")
              }
              className="h-12 w-full min-w-[180px] rounded-panel bg-background pl-11 pr-4 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary outline-none"
            >
              <option value="featured">Featured order</option>
              <option value="newest">Newest first</option>
              <option value="title">Alphabetical</option>
            </select>
          </span>
        </label>
      </div>

      <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        Showing {visibleProjects.length} of {projects.length} projects
      </p>

      <AnimatePresence mode="popLayout">
        {visibleProjects.length > 0 ? (
          <motion.div key="project-list" layout className="space-y-16">
            {visibleProjects.map((project, index) => (
              <EditorialProjectRow
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            className="editorial-card grid min-h-72 place-items-center p-10 text-center"
          >
            <div>
              <p className="font-mono text-sm uppercase tracking-[0.16em] text-white">
                No matching projects
              </p>
              <p className="mt-2 text-sm text-secondary">
                Clear a filter or search a different stack.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
