"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { fetchMe } from "@/lib/auth";

const intro = {
  hidden: { y: 18 },
  visible: { y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const [startHref, setStartHref] = useState("/login");

  useEffect(() => {
    let cancelled = false;
    void fetchMe()
      .then((user) => {
        if (!cancelled && user) setStartHref("/dashboard");
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative isolate overflow-hidden bg-brand-navy text-white" aria-labelledby="hero-title">
        <Image
          src="/images/community-hero.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="pointer-events-none -z-20 object-cover object-[65%_45%] lg:object-[center_50%]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(6,24,51,0.85)_0%,transparent_30%,rgba(6,24,51,0.76)_55%,#061833_89%)] lg:bg-[linear-gradient(180deg,rgba(6,24,51,0.8),transparent_24%),linear-gradient(90deg,#061833_0%,rgba(6,24,51,0.93)_22%,rgba(6,24,51,0.8)_42%,rgba(6,24,51,0.18)_73%,transparent)]"
        />
        <div className="mx-auto flex min-h-[min(90svh,740px)] max-w-6xl items-end px-5 pb-14 pt-48 sm:px-8 lg:min-h-[min(92svh,800px)] lg:items-center lg:pb-18 lg:pt-28">
          <motion.div initial="hidden" animate="visible" variants={intro}>
            <h1 id="hero-title" className="max-w-[16ch] text-balance font-display text-[clamp(2.5rem,5.5vw,4.55rem)] font-bold leading-[1.03] tracking-[-0.055em]">
              Your path to becoming a better developer.
            </h1>
            <p className="mt-5 max-w-[43ch] text-base leading-relaxed text-white/85 sm:text-lg">
              Follow a structured roadmap, write code you can share, and get feedback from developers as you learn.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={startHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-brand motion-safe:transition-[transform,background-color] hover:bg-blue-50 motion-safe:hover:-translate-y-0.5"
              >
                {startHref === "/dashboard" ? "Open dashboard" : "Start learning"}
                <span aria-hidden>↗</span>
              </Link>
              <Link
                href="#paths"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/45 px-5 py-3 text-sm font-semibold transition-colors hover:bg-white/10"
              >
                View roadmaps <span aria-hidden>↓</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
