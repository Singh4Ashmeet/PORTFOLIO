"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { BentoProjectCard } from "@/components/projects/BentoProjectCard";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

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
      <div className="mb-8 grid min-w-0 gap-5 lg:grid-cols-[minmax(240px,1fr)_2fr_220px] lg:items-start">
        <label className="relative block min-w-0">
          <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Search projects
          </span>
          <span className="focus-trace relative block rounded-panel">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary"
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
              className="trace-link font-mono text-[11px] uppercase tracking-[0.12em] text-white disabled:pointer-events-none disabled:text-muted/50"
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
                      ? "border-white bg-white text-background font-semibold"
                      : "border-white/10 bg-surface/60 text-secondary hover:border-white/30 hover:text-white",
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
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary"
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

      <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
        Showing {visibleProjects.length} of {projects.length} projects
      </p>

      <AnimatePresence mode="popLayout">
        {visibleProjects.length > 0 ? (
          <motion.div
            key="project-grid"
            layout
            className="grid gap-6 lg:grid-cols-2"
          >
            {visibleProjects.map((project, index) => (
              <BentoProjectCard
                key={project.slug}
                project={project}
                index={index}
                featuredLayout={!hasFilters && sort === "featured"}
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
