"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { profile } from "@/lib/data";

function RevealLine({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className="block"
        initial={{ y: "1.05em", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const github = profile.socials.find((s) => s.label === "GitHub");
  const linkedin = profile.socials.find((s) => s.label === "LinkedIn");

  return (
    <section className="relative overflow-hidden border-b border-border pt-32 pb-20 md:pt-40 md:pb-28">
      <div
        aria-hidden="true"
        className="tech-grid-bg absolute inset-0 opacity-60"
      />

      <div className="container-page relative z-10 grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
        <div className="min-w-0">
          <motion.div
            className="inline-flex items-center gap-2.5 rounded-button border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-secondary"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.5 }}
          >
            <span>{profile.name}</span>
            <span className="text-muted" aria-hidden="true">
              /
            </span>
            <span className="text-white">{profile.location}</span>
          </motion.div>

          <h1 className="display-heading mt-8 text-white">
            <RevealLine delay={0.14}>Backend &amp; AI</RevealLine>
            <RevealLine delay={0.24}>
              <span className="text-secondary">Engineer.</span>
            </RevealLine>
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-base leading-[1.8] text-secondary md:text-lg"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.38,
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {profile.hero.bio}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3.5"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.48,
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <MagneticWrapper>
              <Link
                href="/projects"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-button bg-white px-7 font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-background transition hover:bg-secondary hover:text-background active:scale-[0.98]"
              >
                {profile.hero.projectCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MagneticWrapper>
            <MagneticWrapper>
              <Link
                href="/resume"
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-button border border-white/20 bg-surface/60 px-7 font-mono text-[12px] uppercase tracking-[0.14em] text-white transition hover:border-white/50 hover:bg-card active:scale-[0.98]"
              >
                {profile.hero.cvCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MagneticWrapper>
          </motion.div>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-6 font-mono text-xs uppercase tracking-[0.14em] text-secondary"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.58, duration: 0.6 }}
          >
            {github ? (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="trace-link text-secondary transition hover:text-white"
              >
                <Github className="h-4 w-4 text-white" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {linkedin ? (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="trace-link text-secondary transition hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-white" aria-hidden="true" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.28, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[360px] lg:ml-auto lg:max-w-[380px]"
        >
          <div className="editorial-card overflow-hidden p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-panel bg-card">
              <Image
                src="/ashmeet.jpg"
                alt="Portrait of Ashmeet Singh"
                width={490}
                height={540}
                quality={95}
                priority
                sizes="(max-width: 1024px) 360px, 380px"
                className="h-full w-full object-cover object-top grayscale-[15%] contrast-[1.04]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
            <div className="flex items-center justify-between gap-4 px-3 pt-4 pb-2 font-mono text-[11px] uppercase tracking-[0.12em]">
              <span className="text-white">{profile.education.degree}</span>
              <span className="text-muted">GTBIT Delhi</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
