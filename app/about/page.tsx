import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AchievementBadge } from "@/components/about/AchievementBadge";
import { LeadershipTimeline } from "@/components/about/LeadershipTimeline";
import { SkillsGrid } from "@/components/about/SkillsGrid";
import { WordReveal } from "@/components/about/WordReveal";
import { MotionReveal } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { certifications, profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ashmeet Singh's background, B.Tech CSE education at GTBIT Delhi, technical skills, IEEE leadership, certifications, and languages.",
};

export default function AboutPage() {
  return (
    <>
      <section className="container-page section-y pt-32">
        <div className="grid gap-12 lg:grid-cols-[360px_1fr]">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <MotionReveal>
              <div className="hairline-panel overflow-hidden p-3">
                <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-card">
                  <Image
                    src="/ashmeet.jpg"
                    alt="Portrait of Ashmeet Singh"
                    width={490}
                    height={540}
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 360px"
                    className="h-full w-full object-cover object-top"
                    priority
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                    {profile.role}
                  </p>
                  <h1 className="mt-3 text-4xl font-bold leading-none text-white">
                    {profile.name}
                  </h1>
                  <p className="mt-4 text-sm leading-[1.8] text-secondary">
                    {profile.about.tagline}
                  </p>
                </div>
              </div>
            </MotionReveal>
          </aside>

          <div className="min-w-0">
            <MotionReveal>
              <SectionLabel>About</SectionLabel>
              <div className="mt-6 border-y border-white/[0.06] py-10">
                <WordReveal text={profile.about.bio} />
              </div>
            </MotionReveal>

            <MotionReveal
              as="section"
              className="relative mt-12 overflow-hidden rounded-card border border-white/[0.08] bg-surface/60 p-7"
            >
              <div className="absolute left-0 top-0 h-full w-px bg-accent/60" />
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
        </div>
      </section>

      <SkillsGrid />
      <LeadershipTimeline />

      <section className="container-page section-y border-t border-border">
        <MotionReveal className="grid gap-10 lg:grid-cols-[260px_1fr]">
          <div>
            <SectionLabel>Certifications</SectionLabel>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-white md:text-4xl">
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
            <SectionLabel>Languages</SectionLabel>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-white md:text-4xl">
              Spoken languages
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 self-center">
            {profile.languages.map((language) => (
              <span
                key={language}
                className="rounded-button border border-white/10 bg-surface/60 px-5 py-2.5 font-mono text-sm text-white"
              >
                {language}
              </span>
            ))}
          </div>
        </MotionReveal>
      </section>

      <AchievementBadge />
    </>
  );
}
