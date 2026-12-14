"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FileDown } from "lucide-react";
import { SITE_META } from "@/data/portfolio";

const NAV_LINKS = [
  { id: "work", label: "Projects", href: "#work" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

const SECTION_IDS = ["hero", "work", "skills", "education", "contact"] as const;

export default function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection("contact");
        return;
      }

      const triggerLine = window.innerHeight * 0.35;
      let current: string | null = null;

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) {
          continue;
        }
        if (el.getBoundingClientRect().top <= triggerLine) {
          current = id;
        }
      }

      setActiveSection(current === "hero" ? null : current);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) {
        return;
      }
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[#121212]/70 backdrop-blur-xl">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
      >
        Skip to projects
      </a>

      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-10 md:px-16"
      >
        <a
          href="#hero"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-white"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-gradient-to-tr from-blue-500 to-orange-500 transition-transform duration-300 group-hover:scale-125 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <span>Aashutosh Goutam</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 text-sm transition-colors focus-visible:text-white ${
                  isActive
                    ? "font-medium text-white"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    aria-hidden="true"
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-blue-500 to-orange-500"
                  />
                )}
              </a>
            );
          })}
        </div>

        <a
          href={SITE_META.resumePath}
          download="Aashutosh_Goutam_Resume.pdf"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-100 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <FileDown className="h-3.5 w-3.5 text-orange-400" aria-hidden="true" />
          <span>Resume</span>
        </a>
      </nav>
    </header>
  );
}
