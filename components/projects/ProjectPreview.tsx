"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/lib/types";

export function ProjectPreview({
  project,
  className = "",
  priority = false,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden rounded-panel border border-white/[0.1] bg-card shadow-[0_12px_40px_rgba(0,0,0,0.45)] ${className}`}
    >
      {project.image?.src ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 680px"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : null}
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
