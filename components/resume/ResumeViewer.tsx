"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Award, Check, Printer } from "lucide-react";
import type { ReactNode } from "react";
import { MotionReveal } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TechTag } from "@/components/ui/TechTag";
import {
  achievements,
  certifications,
  leadership,
  profile,
  projects,
  skills,
} from "@/lib/data";

export function ResumeViewer() {
  const skillEntries = Object.entries(skills);

  return (
    <div className="container-page section-y pt-32 print:max-w-none print:px-0 print:py-0">
      <MotionReveal className="grid gap-8 border-b border-white/[0.06] pb-10 lg:grid-cols-[1fr_auto] lg:items-end print:block print:border-neutral-300 print:pb-4">
        <div>
          <SectionLabel className="print:hidden">Resume</SectionLabel>
          <h1 className="mt-5 text-5xl font-bold leading-none text-white md:text-7xl print:mt-0 print:text-3xl print:text-black">
            {profile.name}
          </h1>
          <p className="mt-4 font-mono text-sm text-accent print:mt-1 print:text-xs print:text-neutral-700">
            {profile.role}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] tracking-[0.1em] text-muted print:mt-2 print:gap-x-4 print:text-[10px] print:text-neutral-700">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`} className="trace-link">
              {profile.email}
            </a>
            {profile.phone ? (
              <a
                href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                className="trace-link"
              >
                {profile.phone}
              </a>
            ) : null}
            {profile.socials
              .filter((social) => social.href.startsWith("http"))
              .map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="trace-link"
                >
                  {social.label}: {social.handle}
                </a>
              ))}
          </div>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-12 items-center justify-center gap-3 rounded-button border border-accent/45 bg-accent/10 px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-accent transition hover:bg-accent hover:text-background active:scale-[0.97] print:hidden"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          Print / Save as PDF
        </button>
      </MotionReveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-[280px_1fr] print:mt-5 print:block">
        <aside className="lg:sticky lg:top-28 lg:self-start print:static print:mb-5">
          <MotionReveal className="hairline-panel p-6 print:border-0 print:bg-transparent print:p-0 print:shadow-none">
            <SectionLabel className="print:text-black">
              Technical Skills
            </SectionLabel>
            <div className="mt-5 grid gap-5 print:mt-2 print:gap-2.5">
              {skillEntries.map(([category, items], groupIndex) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: groupIndex * 0.06 }}
                  className="print:break-inside-avoid"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted print:text-[10px] print:font-bold print:text-neutral-800">
                    {category}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2 print:mt-1 print:gap-1">
                    {items.map((item) => (
                      <TechTag
                        key={item}
                        className="print:border-neutral-300 print:bg-transparent print:px-1.5 print:py-0.5 print:text-[10px] print:text-neutral-800"
                      >
                        {item}
                      </TechTag>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 border-t border-border pt-6 print:mt-4 print:border-neutral-300 print:pt-3">
              <SectionLabel className="print:text-black">
                Languages
              </SectionLabel>
              <div className="mt-3 flex flex-wrap gap-2 print:mt-1.5">
                {profile.languages.map((language) => (
                  <TechTag
                    key={language}
                    className="print:border-neutral-300 print:bg-transparent print:px-1.5 print:py-0.5 print:text-[10px] print:text-neutral-800"
                  >
                    {language}
                  </TechTag>
                ))}
              </div>
            </div>
          </MotionReveal>
        </aside>

        <div className="relative pl-8 print:pl-0">
          <div
            className="absolute left-0 top-0 h-full w-px bg-white/[0.08] print:hidden"
            aria-hidden="true"
          />
          <motion.div
            className="absolute left-0 top-0 h-full w-px origin-top bg-accent print:hidden"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />

          <TimelineSection title="Summary">
            <div className="hairline-panel p-6 print:border-0 print:bg-transparent print:p-0 print:shadow-none">
              <p className="text-sm leading-[1.8] text-secondary print:text-xs print:leading-relaxed print:text-neutral-800">
                {profile.about.bio}
              </p>
            </div>
          </TimelineSection>

          <TimelineSection title="Education">
            <div className="hairline-panel p-6 print:break-inside-avoid print:border-0 print:bg-transparent print:p-0 print:shadow-none">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-bold text-white print:text-sm print:text-black">
                    {profile.education.school}
                  </p>
                  <p className="text-sm text-secondary print:text-xs print:text-neutral-800">
                    {profile.education.degree}
                  </p>
                  <p className="mt-3 text-xs leading-[1.8] text-muted print:mt-1 print:text-[11px] print:text-neutral-700">
                    Coursework: {profile.education.coursework}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-muted print:text-[10px] print:text-neutral-700">
                  {profile.education.timeline}
                </span>
              </div>
            </div>
          </TimelineSection>

          <TimelineSection title="Projects">
            <div className="grid gap-4 print:gap-3">
              {projects.map((project) => (
                <article
                  key={project.slug}
                  className="hairline-panel p-6 print:break-inside-avoid print:rounded-none print:border-0 print:border-b print:border-neutral-200 print:bg-transparent print:p-0 print:pb-3 print:shadow-none"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-bold text-white transition hover:text-accent print:text-sm print:text-black"
                      >
                        {project.title} — {project.subtitle}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-accent print:hidden"
                          aria-hidden="true"
                        />
                      </a>
                      <p className="mt-1 font-mono text-[11px] text-secondary print:text-[10px] print:text-neutral-700">
                        {project.tags.join(" · ")}
                      </p>
                      <ul className="mt-4 grid gap-2 print:mt-2 print:gap-1">
                        {project.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex gap-3 text-xs leading-[1.8] text-muted print:text-[11px] print:leading-snug print:text-neutral-800"
                          >
                            <Check
                              className="mt-1 h-3.5 w-3.5 shrink-0 text-accent print:hidden"
                              aria-hidden="true"
                            />
                            <span
                              className="hidden print:inline"
                              aria-hidden="true"
                            >
                              •
                            </span>
                            {outcome}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="shrink-0 sm:text-right">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-accent print:text-[10px] print:text-neutral-700">
                        {project.timeline}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </TimelineSection>

          <TimelineSection title="Leadership">
            <div className="grid gap-4 print:gap-3">
              {leadership.map((item) => (
                <article
                  key={item.title}
                  className="hairline-panel p-6 print:break-inside-avoid print:rounded-none print:border-0 print:border-b print:border-neutral-200 print:bg-transparent print:p-0 print:pb-3 print:shadow-none"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-bold text-white print:text-sm print:text-black">
                        {item.title}
                      </p>
                      <p className="text-sm text-secondary print:text-xs print:text-neutral-700">
                        {item.organization}
                      </p>
                      <ul className="mt-4 grid gap-2 print:mt-2 print:gap-1">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-3 text-xs leading-[1.8] text-muted print:text-[11px] print:leading-snug print:text-neutral-800"
                          >
                            <Check
                              className="mt-1 h-3.5 w-3.5 shrink-0 text-accent print:hidden"
                              aria-hidden="true"
                            />
                            <span
                              className="hidden print:inline"
                              aria-hidden="true"
                            >
                              •
                            </span>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-muted print:text-[10px] print:text-neutral-700">
                      {item.timeline}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </TimelineSection>

          <TimelineSection title="Certifications">
            <div className="grid gap-3 print:gap-1.5">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="hairline-panel flex flex-wrap items-center justify-between gap-2 px-5 py-4 print:break-inside-avoid print:rounded-none print:border-0 print:bg-transparent print:p-0 print:shadow-none"
                >
                  <div>
                    <p className="text-sm font-semibold text-white print:text-xs print:text-black">
                      {cert.title}
                    </p>
                    <p className="font-mono text-[11px] text-secondary print:text-[10px] print:text-neutral-700">
                      {cert.issuer}
                      {cert.displayYear ? ` · ${cert.displayYear}` : ""}
                    </p>
                  </div>
                  {cert.asset?.pdf ? (
                    <a
                      href={cert.asset.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="trace-link font-mono text-[11px] uppercase tracking-[0.12em] text-accent print:hidden"
                    >
                      PDF
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          </TimelineSection>

          {achievements.length > 0 ? (
            <TimelineSection title="Achievements">
              <div className="grid gap-3 print:gap-1.5">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.title}
                    className="flex items-start gap-4 text-sm print:break-inside-avoid"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-card border border-accent/25 bg-accent/10 text-accent print:hidden">
                      <Award className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-white print:text-xs print:font-semibold print:text-black">
                        {achievement.title}
                      </p>
                      <p className="font-mono text-[11px] text-muted print:text-[10px] print:text-neutral-700">
                        {achievement.context}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </TimelineSection>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function TimelineSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <MotionReveal as="section" className="relative mb-12 last:mb-0 print:mb-5">
      <span
        className="absolute -left-[37px] top-1 h-3 w-3 rounded-full border border-accent bg-background print:hidden"
        aria-hidden="true"
      />
      <SectionLabel className="print:text-black">{title}</SectionLabel>
      <div className="mt-4 print:mt-2">{children}</div>
    </MotionReveal>
  );
}
