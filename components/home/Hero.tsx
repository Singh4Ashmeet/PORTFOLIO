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
      className="relative overflow-hidden pt-24 pb-10 lg:flex lg:h-dvh lg:flex-col lg:justify-between lg:pt-24 lg:pb-8"
    >
      <div
        aria-hidden="true"
        className="tech-grid-bg absolute inset-0 opacity-55"
      />

      <div className="container-page relative z-10 flex flex-1 flex-col justify-between gap-6">
        {/* Top editorial metadata bar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4"
        >
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-secondary">
            <span className="font-semibold text-white">{profile.name}</span>
            <span className="text-muted" aria-hidden="true">
              /
            </span>
            <span>{profile.role}</span>
            <span className="text-muted" aria-hidden="true">
              /
            </span>
            <span>{profile.location}</span>
          </div>

          <span className="inline-flex items-center gap-2 rounded-button border border-white/15 bg-surface/80 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            Open to work
          </span>
        </motion.div>

        {/* Split DESIGNER / Portrait / <CODER> composition */}
        <div className="my-auto grid items-center gap-8 lg:grid-cols-[1fr_minmax(240px,320px)_1fr] xl:grid-cols-[1fr_minmax(260px,350px)_1fr] lg:gap-10">
          {/* LEFT: DESIGNER */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.68,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-2 text-left lg:order-1"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              01 · Architecture &amp; Product
            </p>
            <h1 className="mt-2.5 text-4xl font-extrabold uppercase tracking-[-0.04em] text-white sm:text-5xl xl:text-[3.5rem]">
              Designer
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-[1.75] text-secondary md:text-base">
              Product-minded engineering focused on clear system architecture,
              human-centered AI workflows, and deliberate interfaces.
            </p>
          </motion.div>

          {/* CENTER: Portrait focal point */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ x: parallaxX, y: parallaxY }}
            className="order-1 mx-auto w-full max-w-[260px] will-change-transform sm:max-w-[300px] lg:order-2 lg:max-w-[310px] xl:max-w-[340px]"
          >
            <div className="relative overflow-hidden rounded-card border border-white/15 bg-surface p-2 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-6 left-0 w-0.5 bg-accent"
              />
              <div className="relative aspect-[4/5] max-h-[45vh] w-full overflow-hidden rounded-panel bg-card">
                <Image
                  src="/ashmeet.jpg"
                  alt="Portrait of Ashmeet Singh"
                  width={490}
                  height={540}
                  quality={95}
                  priority
                  sizes="(max-width: 1024px) 300px, 340px"
                  className="h-full w-full object-cover object-top grayscale-[20%] contrast-[1.06]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
              <div className="flex items-center justify-between px-2 pt-2.5 pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                <span className="text-white">GTBIT Delhi</span>
                <span>B.Tech CSE 2025–2029</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: <CODER> */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.68,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-3 text-left lg:text-right"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              02 · Systems &amp; AI
            </p>
            <p
              aria-label="Coder"
              className="mt-2.5 font-mono text-4xl font-bold tracking-tight text-white sm:text-5xl xl:text-[3.35rem]"
            >
              <span className="text-accent">&lt;</span>
              coder
              <span className="text-accent">&gt;</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-[1.75] text-secondary md:text-base lg:ml-auto">
              Building conversational AI agents, AI security pipelines, and
              distributed market-data platforms in Python, Rust, and Java.
            </p>
          </motion.div>
        </div>

        {/* Bottom concise tagline & navigation cue */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-xl text-xs leading-[1.7] text-secondary sm:text-sm">
            {profile.about.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
            <span className="text-muted">Explore via navigation</span>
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
                className="text-secondary transition hover:text-white"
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
                className="text-secondary transition hover:text-white"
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
