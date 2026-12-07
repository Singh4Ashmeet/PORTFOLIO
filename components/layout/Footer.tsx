"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { profile } from "@/lib/data";

export function Footer() {
  const pathname = usePathname();
  if (pathname === "/") {
    return null;
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-background print:hidden">
      <motion.div
        aria-hidden="true"
        className="mx-auto h-px w-full max-w-5xl bg-gradient-to-r from-transparent via-white/30 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.16em] text-white">
              {profile.name}
            </p>
            <p className="mt-4 max-w-md text-sm leading-[1.8] text-secondary">
              {profile.footer.tagline}
            </p>
          </div>
          <nav
            className="grid gap-3 text-sm text-secondary"
            aria-label="Footer navigation"
          >
            {profile.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="trace-link w-fit hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/playground"
              className="trace-link w-fit hover:text-white"
            >
              Playground
            </Link>
            <Link
              href="/certifications"
              className="trace-link w-fit hover:text-white"
            >
              Certifications
            </Link>
          </nav>
          <div className="grid gap-3 text-sm text-secondary">
            {profile.socials.map((item) => (
              <MagneticWrapper
                key={item.href}
                strength={0.06}
                className="w-fit"
              >
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="trace-link hover:text-white"
                >
                  {item.label}
                </a>
              </MagneticWrapper>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-6 font-mono text-[11px] tracking-[0.12em] text-muted">
          <span>{profile.footer.copyright}</span>
          <span>
            {profile.location} · {profile.email}
          </span>
        </div>
      </div>
    </footer>
  );
}
