import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/lib/types";

const blueprintNodes: Record<string, string[]> = {
  "guardrails-2": [
    "PII Tokenization",
    "Signal & Policy Engine",
    "Multi-Turn LLM",
    "Argon2id & Redis",
    "Encrypted Audit",
  ],
  "stock-broker": [
    "Binance WebSocket",
    "Rust Market Engine",
    "Protobuf Contracts",
    "Spring Boot API",
    "Python Backtesting",
  ],
};

export function ProjectPreview({
  project,
  className = "",
}: {
  project: Project;
  className?: string;
}) {
  if (project.image?.src) {
    return (
      <div
        className={`relative overflow-hidden rounded-panel border border-white/[0.08] bg-card ${className}`}
      >
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 600px"
          className="object-cover object-top transition duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  const nodes = blueprintNodes[project.slug] ?? project.tags.slice(0, 5);

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-panel border border-white/[0.08] bg-card p-5 ${className}`}
    >
      <div
        aria-hidden="true"
        className="tech-grid-bg absolute inset-0 opacity-50"
      />
      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
        <span>System Architecture</span>
        <span className="text-secondary">{project.timeline}</span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <div className="flex flex-wrap items-center gap-2">
          {nodes.map((node, index) => (
            <div key={node} className="flex items-center gap-2">
              <span className="rounded-lg border border-white/15 bg-background/85 px-3 py-1.5 font-mono text-[11px] text-white">
                {node}
              </span>
              {index < nodes.length - 1 ? (
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-muted"
                  aria-hidden="true"
                />
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-secondary">
        <span>{project.metric}</span>
        <span>{project.tags.slice(0, 3).join(" · ")}</span>
      </div>
    </div>
  );
}
