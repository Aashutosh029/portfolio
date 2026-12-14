"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { SITE_META } from "@/data/portfolio";

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#121212] py-24 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.12),rgba(249,115,22,0.06),transparent_70%)]"
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: prefersReducedMotion ? 0 : 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 md:px-16"
      >
        <div className="rounded-3xl border border-white/[0.08] bg-white/[0.03] p-8 backdrop-blur-xl sm:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-orange-400">
                Get In Touch
              </p>
              <h2
                id="contact-heading"
                className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl md:text-5xl"
              >
                Open to ML, Data Science &amp; Software Engineering roles.
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {SITE_META.tagline}
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                <span>{SITE_META.location}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#121212]/70 px-4 py-3.5 text-sm text-zinc-200 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span className="inline-flex items-center gap-3">
                  <Github className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>{SITE_META.githubHandle}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" aria-hidden="true" />
              </a>

              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#121212]/70 px-4 py-3.5 text-sm text-zinc-200 transition-all hover:border-blue-400/40 hover:bg-blue-500/10 focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span className="inline-flex items-center gap-3">
                  <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span className="truncate">{SITE_META.linkedinHandle}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" aria-hidden="true" />
              </a>

              <a
                href={`mailto:${SITE_META.email}`}
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#121212]/70 px-4 py-3.5 text-sm text-zinc-200 transition-all hover:border-orange-400/40 hover:bg-orange-500/10 focus-visible:ring-2 focus-visible:ring-orange-400"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail className="h-4 w-4 text-orange-400" aria-hidden="true" />
                  <span>{SITE_META.email}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" aria-hidden="true" />
              </a>

              <a
                href={SITE_META.resumePath}
                download="Aashutosh_Goutam_Resume.pdf"
                className="mt-1 inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-orange-500 px-5 py-3.5 text-sm font-medium text-white shadow-lg shadow-blue-950/30 transition-opacity hover:opacity-95 focus-visible:ring-2 focus-visible:ring-white"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 text-xs text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE_META.name}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
            Next.js 14 · TypeScript · Tailwind CSS · Framer Motion
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
