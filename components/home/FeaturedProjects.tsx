"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { MotionReveal } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TechTag } from "@/components/ui/TechTag";
import { getFeaturedProjects, profile } from "@/lib/data";
import type { Project } from "@/lib/types";

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="mt-7 flex flex-wrap items-center gap-4">
      <Link
        href={`/projects/${project.slug}`}
        className="inline-flex min-h-11 items-center gap-2.5 rounded-button bg-white px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent hover:text-white"
      >
        Read case study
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
          Live demo
        </a>
      ) : null}
    </div>
  );
}

export function FeaturedProjects() {
  const featured = getFeaturedProjects();
  const [first, second, third] = featured;

  return (
    <section
      id="featured-projects"
      className="section-y relative border-b border-border"
    >
      <div className="container-page">
        <MotionReveal className="mb-16 grid gap-6 border-b border-border pb-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <SectionLabel>04 · {profile.featured.label}</SectionLabel>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-white md:text-6xl">
              {profile.featured.title}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-[1.8] text-secondary md:text-base">
              {profile.featured.description}
            </p>
          </div>
          <Link
            href="/projects"
            className="trace-link w-fit font-mono text-[12px] uppercase tracking-[0.16em] text-accent"
          >
            Full archive
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </MotionReveal>

        <div className="space-y-24">
          {/* 01 — Left narrative, Right large visual */}
          {first ? (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="group grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-12"
            >
              <div>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-5xl font-extrabold tracking-tighter text-accent md:text-6xl">
                    01
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    {first.timeline} · {first.metric}
                  </span>
                </div>

                <Link href={`/projects/${first.slug}`} className="mt-4 block">
                  <h3 className="text-3xl font-bold tracking-tight text-white transition group-hover:text-accent md:text-4xl">
                    {first.title}
                  </h3>
                  <p className="mt-1 font-mono text-sm text-secondary">
                    {first.subtitle}
                  </p>
                </Link>

                <p className="mt-5 text-sm leading-[1.85] text-secondary md:text-base">
                  {first.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {first.tags.map((tag) => (
                    <TechTag key={tag}>{tag}</TechTag>
                  ))}
                </div>

                <ProjectActions project={first} />
              </div>

              <Link
                href={`/projects/${first.slug}`}
                aria-label={`View ${first.title} case study`}
                className="block"
              >
                <ProjectPreview
                  project={first}
                  priority
                  className="aspect-[16/9] w-full"
                />
              </Link>
            </motion.article>
          ) : null}

          {/* 02 — Left large visual, Right narrative */}
          {second ? (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="group grid items-center gap-10 border-t border-border pt-20 lg:grid-cols-[7fr_5fr] lg:gap-12"
            >
              <Link
                href={`/projects/${second.slug}`}
                aria-label={`View ${second.title} case study`}
                className="order-2 block lg:order-1"
              >
                <ProjectPreview
                  project={second}
                  className="aspect-[16/9] w-full"
                />
              </Link>

              <div className="order-1 lg:order-2">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-5xl font-extrabold tracking-tighter text-accent md:text-6xl">
                    02
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    {second.timeline} · {second.metric}
                  </span>
                </div>

                <Link href={`/projects/${second.slug}`} className="mt-4 block">
                  <h3 className="text-3xl font-bold tracking-tight text-white transition group-hover:text-accent md:text-4xl">
                    {second.title}
                  </h3>
                  <p className="mt-1 font-mono text-sm text-secondary">
                    {second.subtitle}
                  </p>
                </Link>

                <p className="mt-5 text-sm leading-[1.85] text-secondary md:text-base">
                  {second.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {second.tags.map((tag) => (
                    <TechTag key={tag}>{tag}</TechTag>
                  ))}
                </div>

                <ProjectActions project={second} />
              </div>
            </motion.article>
          ) : null}

          {/* 03 — Editorial wide spread */}
          {third ? (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="group border-t border-border pt-20"
            >
              <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
                <div>
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-5xl font-extrabold tracking-tighter text-accent md:text-6xl">
                      03
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                      {third.timeline} · {third.metric}
                    </span>
                  </div>
                  <Link href={`/projects/${third.slug}`} className="mt-4 block">
                    <h3 className="text-3xl font-bold tracking-tight text-white transition group-hover:text-accent md:text-5xl">
                      {third.title}
                    </h3>
                    <p className="mt-1 font-mono text-sm text-secondary">
                      {third.subtitle}
                    </p>
                  </Link>
                </div>

                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {third.tags.map((tag) => (
                    <TechTag key={tag}>{tag}</TechTag>
                  ))}
                </div>
              </div>

              <Link
                href={`/projects/${third.slug}`}
                aria-label={`View ${third.title} case study`}
                className="mt-8 block"
              >
                <ProjectPreview
                  project={third}
                  className="aspect-[16/9] max-h-[540px] w-full"
                />
              </Link>

              <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_auto] lg:items-center">
                <p className="max-w-2xl text-sm leading-[1.85] text-secondary md:text-base">
                  {third.description}
                </p>
                <ProjectActions project={third} />
              </div>
            </motion.article>
          ) : null}
        </div>
      </div>
    </section>
  );
}
