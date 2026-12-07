"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/lib/types";
import { blurDataUrl } from "@/lib/utils";

export function ProjectPreview({
  project,
  className = "",
  priority = false,
  variant = "thumbnail",
}: {
  project: Project;
  className?: string;
  priority?: boolean;
  variant?: "thumbnail" | "full";
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  const src =
    variant === "thumbnail"
      ? (project.image?.thumbnail ?? project.image?.src)
      : project.image?.src;

  const placeholderBlur = project.image?.blurDataUrl ?? blurDataUrl;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-panel border border-white/[0.1] bg-card shadow-[0_12px_40px_rgba(0,0,0,0.45)] ${className}`}
    >
      {src && !errored ? (
        <Image
          src={src}
          alt={project.image?.alt ?? `${project.title} preview`}
          fill
          priority={priority}
          loading={priority ? undefined : "lazy"}
          unoptimized
          quality={variant === "thumbnail" ? 80 : 85}
          placeholder="blur"
          blurDataURL={placeholderBlur}
          sizes={
            variant === "thumbnail"
              ? "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 680px"
              : "(max-width: 768px) 100vw, 1200px"
          }
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`object-cover object-center transition-all duration-500 ease-out group-hover:scale-[1.03] ${
            loaded ? "opacity-100" : "opacity-85"
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
            {project.title}
          </span>
          <span className="mt-2 font-mono text-[11px] text-secondary">
            {project.tags.slice(0, 4).join(" · ")}
          </span>
        </div>
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/55 via-transparent to-transparent"
        aria-hidden="true"
      />
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-button border border-white/15 bg-background/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-secondary backdrop-blur-md">
        UI Concept Preview
      </span>
    </motion.div>
  );
}
