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
    <section id="skills" className="section-y border-b border-border">
      <div className="container-page">
        <MotionReveal className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <SectionLabel>{"//"} Capabilities</SectionLabel>
            <h2 className="font-editorial mt-4 text-4xl font-semibold tracking-tight text-white md:text-5xl">
              Technical Stack
            </h2>
          </div>
          <p className="max-w-md text-sm leading-[1.8] text-secondary">
            Languages, AI frameworks, backend runtimes, data stores, and tooling
            verified across my repositories.
          </p>
        </MotionReveal>

        <div className="border-b border-border">
          {entries.map(([category, items], index) => {
            const Icon = categoryIcons[category] ?? Code2;
            const numeral = String(index + 1).padStart(2, "0");

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group grid gap-5 border-t border-border py-7 transition-colors duration-300 hover:bg-surface/40 sm:px-3 md:grid-cols-[300px_1fr] md:items-center md:gap-8"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-bold text-accent">
                    {numeral}
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-panel border border-white/10 bg-surface text-secondary transition group-hover:border-accent/50 group-hover:text-white">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold tracking-tight text-white md:text-lg">
                    {category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <TechTag key={item}>{item}</TechTag>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
