"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { STARTER_ROADMAPS, levelById } from "@coddle/shared";

export function PathsShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="paths" className="overflow-hidden bg-brand-navy px-5 py-18 text-white sm:px-8 sm:py-24" aria-labelledby="roadmaps-title">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { y: 14 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-end justify-between gap-5"
        >
          <div>
            <h2 id="roadmaps-title" className="font-display text-3xl font-bold tracking-tight sm:text-5xl">
              Find your path. Follow it through.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
              Start with the fundamentals or go deeper in an area you already know. Every roadmap breaks the work into specific skills.
            </p>
          </div>
          <Link href="/roadmaps" className="rounded-xl border border-white/35 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10">
            Browse all roadmaps <span aria-hidden>↗</span>
          </Link>
        </motion.div>
        <ul aria-label="Featured roadmaps" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STARTER_ROADMAPS.filter((path) =>
            ["programming-foundations", "frontend-developer", "node-backend", "typescript", "cloud-engineering", "system-design"].includes(path.slug)
          ).map((path, index) => (
            <motion.li
              key={path.slug}
              initial={reduceMotion ? false : { y: 18 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: reduceMotion ? 0 : (index % 3) * 0.06, duration: 0.45 }}
            >
              <Link href={`/roadmaps/${path.slug}`} className="group flex h-full flex-col rounded-2xl border border-white/15 bg-white/5 p-5 motion-safe:transition-[transform,border-color,background-color] hover:border-brand-light/75 hover:bg-white/10 motion-safe:hover:-translate-y-1">
                <p className="text-sm text-blue-200">{levelById(path.level)?.label} <span aria-hidden>·</span> {path.steps.length} checkpoints</p>
                <h3 className="mt-2 flex items-baseline justify-between gap-3 text-xl font-bold">
                  {path.name} <span aria-hidden className="text-blue-200">↗</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{path.summary}</p>
                <div className="mt-auto pt-4">
                  <p className="border-t border-white/15 pt-3 text-sm text-white/85">
                    First checkpoint <span aria-hidden>·</span> {path.steps[0]?.title}
                  </p>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
