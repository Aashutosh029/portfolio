"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Database, Server, Wrench } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

const ICON_MAP: Record<string, typeof Cpu> = {
  "ml-ai": Cpu,
  backend: Server,
  data: Database,
  tools: Wrench,
};

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-white/[0.06] bg-[#121212] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 md:px-16">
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
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-orange-400">
            Technical Stack
          </p>
          <h2
            id="skills-heading"
            className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
          >
            Core Capabilities
          </h2>
          <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
            Tools and frameworks used across modeling, retrieval pipelines, APIs,
            and containerized delivery.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = ICON_MAP[group.id] ?? Cpu;
            const isBlue = group.accent === "blue";

            return (
              <motion.div
                key={group.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.06,
                }}
                className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-lg transition-colors hover:border-white/[0.16]"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                      isBlue
                        ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
                        : "border-orange-500/30 bg-orange-500/10 text-orange-300"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-100">
                    {group.category}
                  </h3>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                  {group.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-white/[0.07] bg-[#121212]/70 px-2.5 py-1 text-xs text-zinc-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
