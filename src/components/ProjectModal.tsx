"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Lock,
  X,
} from "lucide-react";
import { ProjectItem } from "@/data/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  // Lock background scroll and restore focus when modal closes
  useEffect(() => {
    if (!project) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      previousFocusRef.current?.focus?.();
    };
  }, [project]);

  // Escape to close & Tab focus trap inside modal
  useEffect(() => {
    if (!project) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) {
        return;
      }

      const focusables = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => el.offsetParent !== null);

      if (focusables.length === 0) {
        event.preventDefault();
        dialogRef.current.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (!active || active === first || !dialogRef.current.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (!active || active === last || !dialogRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  const isBlue = project?.accent === "blue";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.95 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#161618]/95 p-6 shadow-2xl backdrop-blur-2xl focus:outline-none sm:p-8"
          >
            {/* Subtle top accent glow */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-32 rounded-t-3xl bg-gradient-to-b ${
                isBlue
                  ? "from-blue-500/15 to-transparent"
                  : "from-orange-500/15 to-transparent"
              }`}
            />

            {/* Header */}
            <div className="relative z-10 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                      isBlue
                        ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
                        : "border-orange-500/30 bg-orange-500/10 text-orange-300"
                    }`}
                  >
                    {project.index}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                    {project.context}
                  </span>
                </div>

                <h2
                  id="project-modal-title"
                  className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="text-sm font-medium text-zinc-300">
                  {project.subtitle}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-300 transition-colors hover:border-white/25 hover:bg-white/[0.1] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="relative z-10 mt-6 space-y-6 text-sm leading-relaxed">
              {/* Problem */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                  Problem
                </h3>
                <p className="mt-2 text-zinc-200">{project.problem}</p>
              </div>

              {/* What I Built */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                  What I Built
                </h3>
                <ul className="mt-2.5 space-y-2 text-zinc-300">
                  {project.whatIBuilt.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          isBlue ? "bg-blue-400" : "bg-orange-400"
                        }`}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {project.highlights.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.highlights.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-lg border border-white/[0.08] bg-[#121212]/75 px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Tech Stack */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                  Tech Stack
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Links Footer */}
            <div className="relative z-10 mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-zinc-100 transition-all hover:border-blue-400/50 hover:bg-blue-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <FolderGit2
                    className="h-3.5 w-3.5 text-blue-300"
                    aria-hidden="true"
                  />
                  <span>{project.repoStatusLabel}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-zinc-400"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2.5 text-xs text-zinc-400">
                  <Lock className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                  <span>{project.repoStatusLabel}</span>
                </span>
              )}

              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/10 px-4 py-2.5 text-xs font-medium text-orange-200 transition-all hover:border-orange-400/60 hover:bg-orange-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2.5 text-xs text-zinc-400">
                  <ExternalLink
                    className="h-3.5 w-3.5 text-zinc-500"
                    aria-hidden="true"
                  />
                  <span>{project.demoStatusLabel}</span>
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
