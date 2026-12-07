import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { AchievementBadge } from "@/components/about/AchievementBadge";
import { EngineeringPrinciples } from "@/components/about/EngineeringPrinciples";
import { LeadershipTimeline } from "@/components/about/LeadershipTimeline";
import { SkillsGrid } from "@/components/about/SkillsGrid";
import { WordReveal } from "@/components/about/WordReveal";
import { MotionReveal } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { certifications, profile, projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ashmeet Singh's background, B.Tech CSE education at GTBIT Delhi, technical skills, IEEE leadership, certifications, and languages.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container-page section-y relative pt-28 md:pt-36">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-24 select-none font-mono text-[6rem] font-extrabold leading-none tracking-tighter text-white/[0.04] md:text-[9rem]"
        >
          01
        </span>
        <MotionReveal className="border-b border-border pb-10">
          <SectionLabel>{"//"} About Me</SectionLabel>
          <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <h1 className="font-editorial text-4xl font-semibold tracking-tight text-white md:text-6xl">
              {profile.name}
            </h1>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-secondary lg:text-right">
              {profile.role} · {profile.location}
            </p>
          </div>
          <p className="mt-5 max-w-2xl text-base leading-[1.8] text-secondary">
            {profile.about.tagline}
          </p>
        </MotionReveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <MotionReveal>
            <SectionLabel>Overview</SectionLabel>
            <div className="mt-5 border-y border-border py-8">
              <WordReveal text={profile.about.bio} />
            </div>
          </MotionReveal>

          <MotionReveal
            as="section"
            className="relative overflow-hidden rounded-panel border border-border bg-surface/70 p-7"
          >
            <div
              className="absolute left-0 top-0 h-full w-0.5 bg-accent"
              aria-hidden="true"
            />
            <SectionLabel>Education</SectionLabel>
            <h2 className="mt-5 text-2xl font-bold leading-tight text-white">
              {profile.education.degree}
            </h2>
            <p className="mt-3 text-sm leading-[1.8] text-secondary">
              {profile.education.school}
            </p>
            <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.14em] text-muted">
              {profile.education.timeline}
            </p>
            <p className="mt-5 text-sm leading-[1.8] text-secondary">
              Coursework: {profile.education.coursework}
            </p>
          </MotionReveal>
        </div>
      </section>

      <SkillsGrid />

      <EngineeringPrinciples />

      <section className="container-page section-y border-t border-border">
        <MotionReveal className="grid gap-10 lg:grid-cols-[260px_1fr]">
          <div>
            <SectionLabel>{"//"} Development Journey</SectionLabel>
            <h2 className="font-editorial mt-5 text-3xl font-semibold leading-tight text-white md:text-4xl">
              From fundamentals to distributed systems
            </h2>
          </div>
          <div className="border-t border-border">
            {projects.map((project, index) => (
              <article
                key={project.slug}
                className="grid gap-3 border-b border-border py-6 sm:grid-cols-[72px_1fr_auto] sm:items-baseline"
              >
                <span className="font-mono text-xs font-bold text-accent">
                  {String(index + 1).padStart(2, "0")} · {project.timeline}
                </span>
                <div>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="font-semibold text-white transition hover:text-accent"
                  >
                    {project.title} — {project.subtitle}
                  </Link>
                  <p className="mt-1.5 text-sm leading-[1.75] text-secondary">
                    {project.description}
                  </p>
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="trace-link w-fit font-mono text-[11px] uppercase tracking-[0.14em] text-secondary hover:text-white"
                >
                  Case study
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </MotionReveal>
      </section>

      <LeadershipTimeline />

      <section className="container-page section-y border-t border-border">
        <MotionReveal className="grid gap-10 lg:grid-cols-[260px_1fr]">
          <div>
            <SectionLabel>Certifications</SectionLabel>
            <h2 className="font-editorial mt-5 text-3xl font-semibold leading-tight text-white md:text-4xl">
              Verified credentials
            </h2>
            <Link
              href="/certifications"
              className="trace-link mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-accent"
            >
              View all certifications
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert) => (
              <article
                key={cert.title}
                className="editorial-card flex flex-col justify-between p-5"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    {cert.issuer}
                    {cert.displayYear ? ` · ${cert.displayYear}` : ""}
                  </p>
                  <h3 className="mt-3 text-lg font-bold leading-snug text-white">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs leading-[1.7] text-secondary">
                    {cert.description}
                  </p>
                </div>
                {cert.asset?.pdf ? (
                  <a
                    href={cert.asset.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="trace-link mt-5 w-fit font-mono text-[11px] uppercase tracking-[0.14em] text-white hover:text-accent"
                  >
                    View credential
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </MotionReveal>
      </section>

      <section className="container-page pb-20">
        <MotionReveal className="grid gap-10 border-t border-border pt-16 lg:grid-cols-[260px_1fr]">
          <div>
            <SectionLabel>{"//"} Interests &amp; Languages</SectionLabel>
            <h2 className="font-editorial mt-5 text-3xl font-semibold leading-tight text-white md:text-4xl">
              Focus &amp; background
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Technical Focus
              </p>
              <p className="mt-3 text-sm leading-[1.8] text-secondary">
                AI engineering, LLM applications, conversational agents, AI
                security pipelines, and distributed market-data systems.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Spoken Languages
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {profile.languages.map((language) => (
                  <span
                    key={language}
                    className="rounded-button border border-white/10 bg-surface/60 px-4 py-2 font-mono text-xs text-white"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </MotionReveal>
      </section>

      <AchievementBadge />
    </>
  );
}
