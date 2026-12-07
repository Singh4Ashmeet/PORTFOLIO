import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SkillsShowcase } from "@/components/home/SkillsShowcase";
import { MotionReveal } from "@/components/ui/Motion";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Programming languages, AI/ML frameworks, backend development, databases, and tooling used by Ashmeet Singh.",
};

export default function SkillsPage() {
  return (
    <div className="pt-12">
      <SkillsShowcase />
      <section className="container-page py-16">
        <MotionReveal className="flex flex-wrap items-center justify-between gap-6 border-b border-border pb-10">
          <p className="max-w-xl text-sm leading-[1.8] text-secondary">
            Explore how these technologies are applied across conversational AI,
            AI security, and distributed market-data systems.
          </p>
          <Link
            href="/projects"
            className="inline-flex min-h-12 items-center gap-2.5 rounded-button bg-white px-7 font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent hover:text-white"
          >
            View Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </MotionReveal>
      </section>
    </div>
  );
}
