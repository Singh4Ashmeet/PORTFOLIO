import { ArrowRight, Mail } from "lucide-react";
import Link from "next/link";
import { MotionReveal } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { profile } from "@/lib/data";

export function HomeCta() {
  return (
    <section className="section-y">
      <div className="container-page">
        <MotionReveal className="grid gap-8 border-t border-white/15 pt-12 lg:grid-cols-[1.2fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <SectionLabel>05 · Collaboration &amp; Hiring</SectionLabel>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-5xl">
              Let&apos;s build reliable backend and{" "}
              <span className="text-accent">AI systems.</span>
            </h2>
            <p className="mt-4 text-sm leading-[1.8] text-secondary md:text-base">
              Open to backend engineering, AI systems, and software engineering
              internship or project opportunities.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-button bg-white px-7 font-mono text-[12px] font-bold uppercase tracking-[0.14em] text-background transition hover:bg-accent hover:text-white active:scale-[0.98]"
            >
              Get in touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-button border border-white/20 px-6 font-mono text-[12px] uppercase tracking-[0.14em] text-white transition hover:border-accent hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email directly
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
