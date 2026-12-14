"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { CREDENTIALS, EDUCATION } from "@/data/portfolio";

export default function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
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
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-blue-400">
            Academic Background
          </p>
          <h2
            id="education-heading"
            className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
          >
            Education &amp; Credentials
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {EDUCATION.map((edu, index) => {
            const isBlue = edu.accent === "blue";
            return (
              <motion.div
                key={edu.degree}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.45,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                }}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 backdrop-blur-lg sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      isBlue
                        ? "border-blue-500/30 bg-blue-500/10 text-blue-300"
                        : "border-orange-500/30 bg-orange-500/10 text-orange-300"
                    }`}
                  >
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
                    {edu.period}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-semibold tracking-tight text-zinc-50">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-zinc-300">
                  {edu.institution}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {edu.detail}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications & Hackathons */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-10 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 sm:p-8"
        >
          <div className="flex items-center gap-2.5">
            <Award className="h-4 w-4 text-orange-400" aria-hidden="true" />
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-300">
              Certifications &amp; Intensive Programs
            </h3>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CREDENTIALS.map((cred) => (
              <div
                key={cred.title}
                className="rounded-xl border border-white/[0.06] bg-[#121212]/60 p-4"
              >
                <p className="text-sm font-medium text-zinc-100">{cred.title}</p>
                <p className="mt-1.5 text-xs text-zinc-400">{cred.issuer}</p>
                {cred.period && (
                  <p className="mt-1 font-mono text-[11px] text-orange-300">
                    {cred.period}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
