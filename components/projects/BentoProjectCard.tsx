"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import Link from "next/link";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { TechTag } from "@/components/ui/TechTag";
import type { Project } from "@/lib/types";

export function BentoProjectCard({
  project,
  index,
  featuredLayout = false,
}: {
  project: Project;
  index: number;
  featuredLayout?: boolean;
}) {
  const isHeroBento = featuredLayout && index === 0;
  const numeral = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      className={`editorial-card group flex flex-col justify-between overflow-hidden p-5 sm:p-6 ${
        isHeroBento
          ? "lg:col-span-2 lg:grid lg:grid-cols-[1.15fr_1fr] lg:gap-8"
          : ""
      }`}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="block focus:outline-none"
        aria-label={`View ${project.title} case study`}
      >
        <ProjectPreview
          project={project}
          priority={index === 0}
          className={
            isHeroBento
              ? "aspect-[16/9] h-full min-h-[240px]"
              : "aspect-[16/9] w-full"
          }
        />
      </Link>

      <div
        className={`flex flex-col justify-between ${isHeroBento ? "pt-4 lg:pt-1" : "pt-6"}`}
      >
        <div>
          <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <span>
              {numeral} · {project.metric}
            </span>
            <span>{project.timeline}</span>
          </div>

          <Link href={`/projects/${project.slug}`} className="mt-3 block">
            <h3 className="font-editorial text-2xl font-semibold tracking-tight text-white transition group-hover:text-accent sm:text-3xl">
              {project.title}{" "}
              <span className="font-sans text-lg font-normal text-secondary">
                — {project.subtitle}
              </span>
            </h3>
          </Link>

          <p className="mt-3 text-sm leading-[1.75] text-secondary">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <TechTag key={tag}>{tag}</TechTag>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-button border border-white/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-white transition hover:border-white/50 hover:bg-white/[0.06]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-button border border-white/15 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-secondary transition hover:border-white/50 hover:text-white"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Live Demo
              </a>
            ) : null}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:text-secondary"
          >
            Case study
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
