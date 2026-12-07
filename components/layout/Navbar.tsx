"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Command, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MagneticWrapper } from "@/components/ui/MagneticWrapper";
import { profile } from "@/lib/data";
import { cn } from "@/lib/utils";

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Gmail: Mail,
  Email: Mail,
};

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) {
      return () => {
        document.body.style.overflow = "";
      };
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-4 print:hidden"
    >
      <nav
        className={cn(
          "mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between rounded-card border px-4 backdrop-blur-xl transition duration-300 sm:px-6",
          scrolled
            ? "border-white/20 bg-background/90 shadow-[0_12px_50px_rgba(0,0,0,0.55)]"
            : "border-white/[0.09] bg-background/75",
        )}
        aria-label="Main navigation"
      >
        <MagneticWrapper strength={0.06}>
          <Link
            href="/"
            className="flex items-center gap-2.5 font-mono text-sm font-bold uppercase tracking-[0.18em] text-white"
            aria-label="Ashmeet Singh home"
            onClick={() => setOpen(false)}
          >
            <span className="font-editorial text-lg font-bold tracking-tight text-white">
              AS
            </span>
            <span className="hidden text-[11px] font-medium tracking-[0.16em] text-secondary sm:inline">
              / Ashmeet Singh
            </span>
          </Link>
        </MagneticWrapper>

        <div className="hidden items-center gap-1 md:flex">
          {profile.nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : item.href.startsWith("/#")
                  ? false
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-button px-3.5 py-2 text-[13px] text-secondary transition hover:text-white",
                  active && "text-white",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-x-3 bottom-0 h-0.5 bg-accent"
                    aria-hidden="true"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("open-command-palette"))
            }
            aria-label="Open command palette (Ctrl+K)"
            className="inline-flex h-9 items-center gap-1.5 rounded-button border border-white/10 px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-secondary transition hover:border-accent/50 hover:text-white"
          >
            <Command className="h-3 w-3 text-accent" aria-hidden="true" />
            <span>K</span>
          </button>
          {profile.socials.map((item) => {
            const Icon =
              socialIcons[item.label as keyof typeof socialIcons] ?? Mail;
            const external = item.href.startsWith("http");
            return (
              <MagneticWrapper key={item.href} strength={0.06}>
                <a
                  href={item.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="grid h-9 w-9 place-items-center rounded-card border border-white/10 text-secondary transition hover:border-accent/40 hover:text-white"
                  aria-label={item.label}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticWrapper>
            );
          })}
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-card border border-white/[0.12] text-white md:hidden"
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu backdrop"
              className="fixed inset-0 -z-10 bg-background/45 backdrop-blur-md md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              role="navigation"
              aria-label="Mobile navigation"
              className="fixed right-4 top-24 w-[min(24rem,calc(100vw-2rem))] rounded-card border border-white/[0.09] bg-surface/95 p-7 shadow-[0_28px_110px_rgba(0,0,0,0.6)] backdrop-blur-xl md:hidden"
              initial={{ opacity: 0, x: 48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 48 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="grid gap-2">
                {profile.nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-card border border-white/[0.06] px-4 py-4 text-lg text-secondary transition hover:border-accent/30 hover:text-white"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    window.dispatchEvent(new Event("open-command-palette"));
                  }}
                  aria-label="Open command palette"
                  className="inline-flex h-11 items-center gap-2 rounded-card border border-white/[0.08] px-3.5 font-mono text-xs text-secondary hover:text-white"
                >
                  <Command
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                  Palette
                </button>
                {profile.socials.map((item) => {
                  const Icon =
                    socialIcons[item.label as keyof typeof socialIcons] ?? Mail;
                  const external = item.href.startsWith("http");
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="grid h-11 w-11 place-items-center rounded-card border border-white/[0.08] text-secondary hover:text-white"
                      aria-label={item.label}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
