"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { springItem, staggerGroup } from "@/components/motion/variants";
import { MotionReveal } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { TechTag } from "@/components/ui/TechTag";
import { skills } from "@/lib/data";

const categoryIcons: Record<string, LucideIcon> = {
  "Programming Languages": Code2,
  "AI / Machine Learning": BrainCircuit,
  "Backend Development": Server,
  Databases: Database,
  "Tools and Technologies": Wrench,
};

export function SkillsShowcase() {
  const entries = Object.entries(skills);

  return (
    <section
      id="skills"
      className="section-y border-b border-border bg-background/50"
    >
      <div className="container-page">
        <MotionReveal className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <SectionLabel>Technical Stack</SectionLabel>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
              Core Technologies
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.8] text-secondary">
            Languages, AI frameworks, backend runtimes, data stores, and tooling
            used across my engineering projects.
          </p>
        </MotionReveal>

        <motion.div
          variants={staggerGroup}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {entries.map(([category, items], index) => {
            const Icon = categoryIcons[category] ?? Code2;
            const spanClass =
              index === entries.length - 1 && entries.length % 3 === 2
                ? "lg:col-span-2"
                : "";

            return (
              <motion.article
                key={category}
                variants={springItem}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={`editorial-card flex flex-col justify-between p-6 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid h-10 w-10 place-items-center rounded-panel border border-white/10 bg-white/[0.04] text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      {items.length} tools
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                    {category}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <TechTag key={item}>{item}</TechTag>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
