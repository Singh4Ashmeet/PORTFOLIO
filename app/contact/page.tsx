import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { MotionReveal } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Ashmeet Singh for hiring, collaboration, open source or other inquiries.",
};

export default function ContactPage() {
  return (
    <section className="pt-28 md:pt-32">
      <div className="container-page border-b border-border pb-12">
        <MotionReveal>
          <SectionLabel>{"//"} Contact</SectionLabel>
          <h1 className="font-editorial mt-4 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-tight text-white md:text-6xl">
            Let&apos;s build something{" "}
            <span className="text-accent">reliable</span> together.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-[1.85] text-secondary md:text-base">
            Open to backend engineering, AI systems, and software engineering
            collaborations. Reach out via the form or any direct channel below.
          </p>
        </MotionReveal>
      </div>

      <div className="container-page section-y grid gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20">
        <MotionReveal>
          <ContactForm />
        </MotionReveal>

        <MotionReveal delay={0.08} className="lg:pt-2">
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Build signal, <span className="text-accent">not noise.</span>
          </h2>
          <p className="mt-5 max-w-md text-sm leading-[1.85] text-secondary">
            Use the form or direct links for hiring, collaboration, open source,
            or other inquiries.
          </p>

          <div className="mt-10 border-t border-border">
            <div className="border-b border-border py-4 font-mono text-sm">
              <span className="text-muted">email</span>
              <span className="mx-3 text-muted/60">.....</span>
              <a
                href={`mailto:${profile.email}`}
                className="trace-link text-white"
              >
                {profile.email}
              </a>
            </div>
            {profile.phone ? (
              <div className="border-b border-border py-4 font-mono text-sm">
                <span className="text-muted">phone</span>
                <span className="mx-3 text-muted/60">.....</span>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="trace-link text-white"
                >
                  {profile.phone}
                </a>
              </div>
            ) : null}
            {profile.socials
              .filter((social) => social.href.startsWith("http"))
              .map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center border-b border-border py-4 font-mono text-sm transition hover:bg-panel"
                >
                  <span className="text-muted">
                    {social.label.toLowerCase()}
                  </span>
                  <span className="mx-3 text-muted/60">.....</span>
                  <span className="text-white">{social.handle}</span>
                  <ArrowUpRight
                    className="ml-auto h-4 w-4 text-accent transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            <div className="border-b border-border py-4 font-mono text-sm">
              <span className="text-muted">location</span>
              <span className="mx-3 text-muted/60">.....</span>
              <span className="text-white">{profile.location}</span>
            </div>
          </div>

          <p className="mt-8 font-mono text-xs leading-relaxed text-muted">
            Direct email is always available if you prefer not to use the form.
          </p>
        </MotionReveal>
      </div>
    </section>
  );
}
