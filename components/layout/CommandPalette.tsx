"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Command, Search, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/lib/data";

type PaletteItem = {
  label: string;
  href: string;
  group: "Pages" | "Case Studies";
  keywords: string;
};

const baseItems: PaletteItem[] = [
  { label: "Home", href: "/", group: "Pages", keywords: "landing hero start" },
  {
    label: "About",
    href: "/about",
    group: "Pages",
    keywords: "bio education leadership journey",
  },
  {
    label: "Skills",
    href: "/skills",
    group: "Pages",
    keywords: "tech stack python rust java",
  },
  {
    label: "Projects",
    href: "/projects",
    group: "Pages",
    keywords: "work portfolio case studies",
  },
  {
    label: "Playground",
    href: "/playground",
    group: "Pages",
    keywords: "api websocket architecture simulator demo",
  },
  {
    label: "Resume",
    href: "/resume",
    group: "Pages",
    keywords: "cv print pdf experience",
  },
  {
    label: "Certifications",
    href: "/certifications",
    group: "Pages",
    keywords: "ibm microsoft upgrad newton school",
  },
  {
    label: "Contact",
    href: "/contact",
    group: "Pages",
    keywords: "email message hire",
  },
];

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<PaletteItem[]>(() => {
    const projectItems: PaletteItem[] = projects.map((project) => ({
      label: `${project.title} — ${project.subtitle}`,
      href: `/projects/${project.slug}`,
      group: "Case Studies",
      keywords: project.tags.join(" "),
    }));
    return [...baseItems, ...projectItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems;
    }
    return allItems.filter((item) =>
      `${item.label} ${item.group} ${item.keywords}`.toLowerCase().includes(q),
    );
  }, [allItems, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    }

    function onOpenEvent() {
      setOpen(true);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  function navigateTo(href: string) {
    setOpen(false);
    router.push(href);
  }

  function handleListKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (filtered.length === 0) {
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + filtered.length) % filtered.length,
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filtered[selectedIndex];
      if (target) {
        navigateTo(target.href);
      }
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[120] flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-sm print:hidden"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-card border border-white/15 bg-surface shadow-[0_28px_100px_rgba(0,0,0,0.8)]"
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <Search
                className="h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleListKeyDown}
                placeholder="Jump to page or case study..."
                aria-label="Search navigation commands"
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-muted"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="rounded-panel p-1 text-muted transition hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length > 0 ? (
                <ul role="listbox" aria-label="Navigation options">
                  {filtered.map((item, index) => {
                    const active = index === selectedIndex;
                    return (
                      <li key={item.href}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={active}
                          onMouseEnter={() => setSelectedIndex(index)}
                          onClick={() => navigateTo(item.href)}
                          className={`flex w-full items-center justify-between rounded-panel px-3.5 py-2.5 text-left text-sm transition ${
                            active
                              ? "bg-white/[0.08] text-white"
                              : "text-secondary hover:bg-white/[0.04] hover:text-white"
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                              {item.group}
                            </span>
                            <span>{item.label}</span>
                          </span>
                          <ArrowRight
                            className={`h-3.5 w-3.5 transition ${
                              active ? "text-accent" : "text-muted"
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="px-4 py-8 text-center font-mono text-xs text-muted">
                  No matching routes.
                </p>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border bg-panel px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3 text-accent" aria-hidden="true" />
                ↑↓ Navigate · Enter Open
              </span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
