"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { PointerEvent } from "react";
import { profile } from "@/lib/data";
import { designTokens } from "@/lib/tokens";

export function Hero() {
  const github = profile.socials.find((s) => s.label === "GitHub");
  const linkedin = profile.socials.find((s) => s.label === "LinkedIn");
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const parallaxX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });
  const parallaxY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.5 });

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || prefersReducedMotion) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * -12);
    rawY.set(ny * -8);
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <section
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden pt-24 pb-8 lg:flex lg:h-dvh lg:flex-col lg:justify-between lg:pt-24 lg:pb-8"
    >
      <div
        aria-hidden="true"
        className="tech-grid-bg absolute inset-0 opacity-50"
      />

      <div className="container-page relative z-10 flex flex-1 flex-col justify-between gap-5 lg:gap-6">
        {/* Top editorial metadata bar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: designTokens.motion.durationBase,
            ease: designTokens.motion.ease,
          }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3.5"
        >
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-secondary">
            <span className="font-semibold text-white">{profile.name}</span>
            <span className="text-muted" aria-hidden="true">
              /
            </span>
            <span>{profile.role}</span>
            <span className="hidden text-muted sm:inline" aria-hidden="true">
              /
            </span>
            <span className="hidden sm:inline">{profile.location}</span>
          </div>

          <span className="inline-flex items-center gap-2 rounded-button border border-white/15 bg-surface/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            Open to work
          </span>
        </motion.div>

        {/* Split DESIGNER / Portrait / <CODER> composition */}
        <div className="my-auto grid items-center gap-6 lg:grid-cols-[1fr_minmax(240px,320px)_1fr] xl:grid-cols-[1fr_minmax(260px,350px)_1fr] lg:gap-12">
          {/* CENTER on mobile (top), CENTER on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: designTokens.motion.durationSlow,
              delay: 0.06,
              ease: designTokens.motion.ease,
            }}
            style={{ x: parallaxX, y: parallaxY }}
            className="order-1 relative mx-auto w-full max-w-[230px] will-change-transform sm:max-w-[270px] lg:order-2 lg:max-w-[310px] xl:max-w-[345px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-2.5 top-5 bottom-10 w-20 bg-accent/85 sm:-right-3 sm:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-2 top-2 bottom-14 w-px bg-accent"
            />

            <div className="relative overflow-hidden rounded-panel border border-white/15 bg-surface p-2 shadow-[0_24px_80px_rgba(0,0,0,0.7)]">
              <div className="relative aspect-[4/5] max-h-[38vh] w-full overflow-hidden rounded-panel bg-card lg:max-h-[46vh]">
                <Image
                  src="/ashmeet.webp"
                  alt="Portrait of Ashmeet Singh"
                  width={492}
                  height={538}
                  quality={85}
                  priority
                  placeholder="blur"
                  blurDataURL="data:image/webp;base64,UklGRqwAAABXRUJQVlA4IKAAAADwBACdASoWABgAPt1kqU+opaOiKAqpEBuJagCo9A+D6RdkRKnQa1H7x1i275Q1e2QA/vQy1/Shi2Nju3cimuN0X3BSxn2AYIIP7hcFN05YWc0Ii/n6PKzXBitGFvTDGeyokrJmHMsAT1M1rdoAstsffJs/vwMZu7//gzV1dj5aPCzQiH06TA2qHa9Evt2X0J4eUyfYFHSRw3rxBOn3DYAA"
                  sizes="(max-width: 1024px) 270px, 345px"
                  className="h-full w-full object-cover object-top grayscale-[35%] contrast-[1.08]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/65 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-2 pb-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                <span className="text-white">GTBIT Delhi</span>
                <span>B.Tech CSE</span>
              </div>
            </div>
          </motion.div>

          {/* LEFT: DESIGNER */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: designTokens.motion.durationSlow,
              delay: 0.1,
              ease: designTokens.motion.ease,
            }}
            className="order-2 border-t border-border pt-4 text-left lg:order-1 lg:border-t-0 lg:pt-0"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {"//"} DESIGNER
            </p>
            <h1 className="font-editorial mt-1.5 text-4xl font-semibold uppercase tracking-[-0.02em] text-white sm:text-5xl xl:text-[4.25rem]">
              Designer
            </h1>
            <p className="mt-2.5 max-w-sm text-sm leading-[1.7] text-secondary md:text-base">
              Product-minded engineering focused on clear system architecture,
              human-centered AI workflows, and deliberate interfaces.
            </p>
          </motion.div>

          {/* RIGHT: <CODER> */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: designTokens.motion.durationSlow,
              delay: 0.16,
              ease: designTokens.motion.ease,
            }}
            className="order-3 border-t border-border pt-4 text-left lg:border-t-0 lg:pt-0 lg:text-right"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {"//"} CODER
            </p>
            <p
              aria-label="Coder"
              className="font-editorial mt-1.5 text-4xl font-semibold uppercase tracking-[-0.02em] text-white sm:text-5xl xl:text-[4.25rem]"
            >
              <span className="font-mono text-accent">&lt;</span>
              Coder
              <span className="font-mono text-accent">&gt;</span>
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-[1.7] text-secondary md:text-base lg:ml-auto">
              Building conversational AI agents, AI security pipelines, and
              distributed market-data platforms in Python, Rust, and Java.
            </p>
          </motion.div>
        </div>

        {/* Bottom concise tagline & navigation cue */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.28,
            duration: designTokens.motion.durationBase,
            ease: designTokens.motion.ease,
          }}
          className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="flex max-w-xl items-center gap-2.5 text-xs leading-[1.65] text-secondary sm:text-sm">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            />
            {profile.about.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="hidden text-muted md:inline">
              Explore via navigation
            </span>
            <Link
              href="/projects"
              className="trace-link text-white transition hover:text-accent"
            >
              Projects
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="trace-link text-secondary transition hover:text-white"
            >
              About
            </Link>
            {github ? (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-secondary transition hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
            {linkedin ? (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-secondary transition hover:text-accent"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
