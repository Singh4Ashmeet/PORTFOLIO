"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";

const reliabilitySpecs = [
  { label: "Access Control", value: "Argon2id + Fail-Closed Redis" },
  { label: "Audit Integrity", value: "Hash-Chained + AES-256-GCM" },
  { label: "Market Replay", value: "Gap Detection + Auto-Resync" },
];

export function EngineeringPrinciples() {
  return (
    <section className="container-page section-y border-t border-border">
      <div className="mb-14">
        <SectionLabel>{"//"} Engineering Philosophy</SectionLabel>
        <h2 className="font-editorial mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">
          How I approach software
        </h2>
      </div>

      <div className="space-y-20">
        {/* Principle 01 — Oversized typographic editorial statement */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-6 border-t border-border pt-10 lg:grid-cols-[120px_1.1fr_0.9fr] lg:items-start lg:gap-10"
        >
          <span className="font-mono text-4xl font-extrabold tracking-tighter text-accent">
            01
          </span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              Principle 01 · Structure
            </p>
            <h3 className="font-editorial mt-3 text-3xl font-semibold leading-[1.05] text-white md:text-5xl">
              Build with clarity.
            </h3>
          </div>
          <p className="text-sm leading-[1.85] text-secondary md:text-base lg:pt-6">
            Complex AI pipelines and distributed systems only matter when their
            behavior is predictable and inspectable. I structure services around
            explicit contracts—from Protobuf schemas across Rust, Java, and
            Python to deterministic policy layers ahead of LLM inference.
          </p>
        </motion.article>

        {/* Principle 02 — Asymmetric split with technical spec sketch */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-10 border-t border-border pt-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14"
        >
          <div>
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-4xl font-extrabold tracking-tighter text-accent">
                02
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Principle 02 · Resilience
              </span>
            </div>
            <h3 className="font-editorial mt-4 text-3xl font-semibold leading-[1.05] text-white md:text-5xl">
              Engineer for reliability.
            </h3>
            <p className="mt-5 max-w-lg text-sm leading-[1.85] text-secondary md:text-base">
              Real-world systems degrade—streams drop packets, caches fail, and
              inputs carry risk. I design backends that fail safely under
              pressure, verify every boundary, and leave a clear audit trail.
            </p>
          </div>

          <div className="rounded-panel border border-border bg-surface p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
              {"//"} Verified Patterns Across Repositories
            </p>
            <div className="mt-5 divide-y divide-border">
              {reliabilitySpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-wrap items-center justify-between gap-2 py-3.5 font-mono text-xs"
                >
                  <span className="text-muted">{spec.label}</span>
                  <span className="text-white">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.article>

        {/* Principle 03 — Restrained scrapbook editorial composition with authentic project visuals */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-10 border-t border-border pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14"
        >
          <div className="order-2 grid grid-cols-2 gap-4 lg:order-1">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-panel border border-white/15 bg-card">
              <Image
                src="/projects/credgen-ai-thumb.webp"
                alt="CREDGEN conversational AI loan assistant interface preview"
                fill
                loading="lazy"
                quality={80}
                sizes="(max-width: 1024px) 50vw, 280px"
                className="object-cover object-left-top transition duration-500 group-hover:scale-[1.04]"
              />
            </div>
            <div className="group relative mt-6 aspect-[4/3] overflow-hidden rounded-panel border border-accent/30 bg-card">
              <Image
                src="/projects/stock-broker-thumb.webp"
                alt="STOCK_BROKER market data chart and order-book preview"
                fill
                loading="lazy"
                quality={80}
                sizes="(max-width: 1024px) 50vw, 280px"
                className="object-cover object-left-top transition duration-500 group-hover:scale-[1.04]"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-4xl font-extrabold tracking-tighter text-accent">
                03
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Principle 03 · Craft
              </span>
            </div>
            <h3 className="font-editorial mt-4 text-3xl font-semibold leading-[1.05] text-white md:text-5xl">
              Make complexity feel simple.
            </h3>
            <p className="mt-5 max-w-lg text-sm leading-[1.85] text-secondary md:text-base">
              Whether streaming loan guidance over SSE or surfacing security
              telemetry and market order books, the user-facing layer should
              translate deep technical mechanics into calm, legible interfaces.
            </p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
