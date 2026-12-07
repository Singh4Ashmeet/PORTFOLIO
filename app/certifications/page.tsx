import type { Metadata } from "next";
import { ArrowUpRight, FileText } from "lucide-react";
import Image from "next/image";
import { MotionReveal } from "@/components/ui/Motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { certifications } from "@/lib/data";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Verified certifications in Generative AI, Power BI Data Analytics, and Python for Data Science earned by Ashmeet Singh.",
};

export default function CertificationsPage() {
  return (
    <section className="container-page section-y pt-28 md:pt-32">
      <MotionReveal>
        <SectionLabel>{"//"} Credentials</SectionLabel>
        <h1 className="font-editorial mt-5 text-4xl font-semibold leading-none tracking-tight text-white md:text-6xl">
          Certifications
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-[1.8] text-secondary">
          Completed certifications in generative AI, data analytics, and Python
          for data science.
        </p>
      </MotionReveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, index) => (
          <MotionReveal key={cert.title} delay={index * 0.06}>
            <article className="editorial-card flex h-full flex-col overflow-hidden">
              {cert.asset?.image ? (
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-card">
                  <Image
                    src={cert.asset.image}
                    alt={`${cert.title} certificate from ${cert.issuer}`}
                    fill
                    loading="lazy"
                    quality={82}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top transition duration-500 hover:scale-[1.02]"
                  />
                </div>
              ) : null}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    {cert.issuer}
                    {cert.displayYear ? ` · ${cert.displayYear}` : ""}
                  </p>
                  <h2 className="mt-3 font-mono text-xl font-bold leading-snug text-white">
                    {cert.title}
                  </h2>
                  <p className="mt-3 text-sm leading-[1.75] text-secondary">
                    {cert.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-button border border-white/10 px-2.5 py-1 font-mono text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {cert.asset?.pdf ? (
                  <a
                    href={cert.asset.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-11 items-center justify-between rounded-button border border-white/15 px-4 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition hover:border-accent hover:text-accent"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileText
                        className="h-4 w-4 text-accent"
                        aria-hidden="true"
                      />
                      Open certificate PDF
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
