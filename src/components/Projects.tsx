"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Lock, Maximize2 } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import ProjectModal from "./ProjectModal";

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const isBlue = project.accent === "blue";

  const glowClass = isBlue
    ? "from-blue-500/20 via-sky-500/10 to-transparent"
    : "from-orange-500/20 via-amber-500/10 to-transparent";

  const borderHoverClass = isBlue
    ? "hover:border-blue-400/35"
    : "hover:border-orange-400/35";

  const indexBadgeClass = isBlue
    ? "text-blue-300 border-blue-500/30 bg-blue-500/10"
    : "text-orange-300 border-orange-500/30 bg-orange-500/10";

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={
        prefersReducedMotion
          ? undefined
          : { y: -6, transition: { duration: 0.22, ease: "easeOut" } }
      }
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.5,
        delay: prefersReducedMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={() => onSelect(project)}
      className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl transition-colors duration-300 sm:p-8 ${borderHoverClass}`}
    >
      {/* Subtle hover glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${glowClass} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div className="relative z-10 space-y-5">
        {/* Card header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${indexBadgeClass}`}
              >
                {project.index}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-zinc-400">
                {project.context}
              </span>
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-50">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(project);
                }}
                className="text-left transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                {project.title}
              </button>
            </h3>
            <p className="text-sm font-medium text-zinc-300">
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Problem & Approach */}
        <div className="space-y-3.5 text-sm leading-relaxed">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              Problem
            </p>
            <p className="mt-1 text-zinc-300">{project.problem}</p>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              Approach
            </p>
            <p className="mt-1 text-zinc-300">{project.approach}</p>
          </div>
        </div>

        {/* Verified Highlights */}
        <ul className="flex flex-wrap gap-2" aria-label="Key project details">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-white/[0.07] bg-[#121212]/60 px-2.5 py-1 font-mono text-[11px] text-zinc-200"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer: Tech Stack & Actions */}
      <div className="relative z-10 mt-7 space-y-5 border-t border-white/[0.07] pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-zinc-100 transition-all hover:border-blue-400/50 hover:bg-blue-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
            >
              <FolderGit2 className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
              <span>{project.repoStatusLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2 text-xs text-zinc-400">
              <Lock className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              <span>{project.repoStatusLabel}</span>
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(project);
            }}
            aria-label={`View full details for ${project.title}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
            <span>Details</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="work"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-[#121212] py-24 sm:py-32"
    >
      {/* Bespoke ambient blue/orange backdrop generated via Nano Banana */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-35 mix-blend-screen"
        style={{ backgroundImage: "url('/images/ambient-glow.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#121212] via-transparent to-[#121212]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 md:px-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-2xl space-y-3"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-blue-400">
            Selected Engineering
          </p>
          <h2
            id="projects-heading"
            className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl md:text-5xl"
          >
            Production ML, RAG &amp; Applied AI Systems
          </h2>
          <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
            Systems designed from raw telemetry and unstructured documents through
            evaluation, API serving, and user-facing interfaces. Click any card
            to inspect architecture details.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
