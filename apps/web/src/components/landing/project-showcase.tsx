"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { levelById, STARTER_PROJECTS } from "@coddle/shared";

const featured = STARTER_PROJECTS.filter((project) =>
  ["single-page-cv", "personal-portfolio", "rest-notes-api"].includes(project.slug),
);

export function ProjectShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-b border-border bg-surface px-5 py-18 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <h2 id="projects-title" className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              What you’ll build.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Each project comes with a brief and a checklist. Publish your finished work with a repository or a live demo.
            </p>
          </div>
          <Link href="/projects" className="rounded-xl border border-border-strong px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle">
            Browse all projects <span aria-hidden>↗</span>
          </Link>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <motion.li
              key={project.slug}
              initial={reduceMotion ? false : { y: 22 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: reduceMotion ? 0 : index * 0.08, duration: 0.45 }}
            >
              <Link href={`/projects/${project.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-subtle shadow-sm transition-colors hover:border-brand/60">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-brand-soft">
                  <Image
                    src={project.exampleImageUrl}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.045]"
                  />
                </div>
                <div className="p-5">
                  <p className="text-sm text-ink-muted">
                    {levelById(project.level)?.label} <span aria-hidden>·</span> {project.estimatedHours} hours
                  </p>
                  <h3 className="mt-2 flex items-center justify-between gap-2 font-display text-xl font-bold text-ink">
                    {project.title} <span aria-hidden className="text-ink-muted">↗</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
