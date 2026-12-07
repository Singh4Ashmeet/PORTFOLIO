import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Selected Systems",
  description: "Immersive technical stories by Ashmeet Singh.",
};

export default function ProjectsPage() {
  return (
    <div className="editorial-page projects-page">
      <header className="page-intro">
        <p className="kicker">SELECTED SYSTEMS / 2025—26</p>
        <h1>
          Software with
          <br />
          <em>consequences.</em>
        </h1>
        <p className="intro-copy">
          A field guide to the systems I have designed, shipped, and
          stress-tested — conversational AI, security infrastructure, and market
          data.
        </p>
      </header>
      <div className="project-index">
        {projects.map((project, index) => (
          <article
            className={`project-story project-story-${index + 1}`}
            key={project.slug}
          >
            <div className="project-number">0{index + 1}</div>
            <div className="project-copy">
              <p className="kicker">
                {project.timeline} / {project.metric}
              </p>
              <h2>
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h2>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">
                {project.tags.slice(0, 5).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-actions">
                <Link href={`/projects/${project.slug}`}>
                  Read the case study <ArrowUpRight size={15} />
                </Link>
                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                  <Github size={15} /> Source
                </a>
              </div>
            </div>
            <Link
              href={`/projects/${project.slug}`}
              className="project-visual"
              aria-label={`Open ${project.title} case study`}
            >
              <Image
                src={project.image?.src ?? "/ashmeet.webp"}
                alt={project.image?.alt ?? project.title}
                fill
                priority={index === 0}
                loading="eager"
                unoptimized
                placeholder={project.image?.blurDataUrl ? "blur" : "empty"}
                blurDataURL={project.image?.blurDataUrl}
                sizes="(max-width: 900px) 100vw, 62vw"
              />
              <span>OPEN PROJECT ↗</span>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
