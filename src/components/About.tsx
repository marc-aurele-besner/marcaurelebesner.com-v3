"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import GlassCard from "./GlassCard";

/**
 * The hero is fully visible on its first frame: no opacity fade, so the
 * largest paint is immediate and client-side navigations back home never
 * flash an empty hero. Lines only settle into place with a short slide.
 */
export default function About() {
  const reduceMotion = useReducedMotion();
  const settle = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { y: 14 },
          animate: { y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="about" className="pt-8 pb-12 scroll-mt-28">
      <div className="max-w-4xl">
        <motion.div {...settle(0)}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.05] bg-gradient-to-r from-[var(--accent)] via-black dark:via-white to-slate-900 dark:to-white bg-clip-text text-transparent tracking-[-0.03em]">
            Senior Web3/AI Engineer
          </h1>
        </motion.div>

        <motion.div {...settle(0.05)}>
          <h2 className="sr-only">Specialties</h2>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm sm:text-base font-medium text-slate-600 dark:text-gray-200/80">
            <li>Smart Contracts</li>
            <li aria-hidden className="text-slate-400 dark:text-grayTone/60">·</li>
            <li>AI Agents</li>
            <li aria-hidden className="text-slate-400 dark:text-grayTone/60">·</li>
            <li>Decentralized Infrastructure</li>
            <li aria-hidden className="text-slate-400 dark:text-grayTone/60">·</li>
            <li>DevTooling &amp; SDKs</li>
          </ul>
        </motion.div>

        <motion.p
          {...settle(0.1)}
          className="mt-6 text-lg sm:text-xl leading-relaxed text-slate-700 dark:text-gray-200/90 max-w-3xl"
        >
          I design and build decentralized apps, smart contracts, SDKs, open
          source tools, block explorers and AI agents, with hands-on work in
          decentralized encryption and data storage.
        </motion.p>

        <motion.div {...settle(0.15)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href="/#contact"
            className="btn-primary inline-flex items-center gap-2 rounded-lg bg-[var(--accent-fill)] text-darkBlue font-semibold px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 shadow-lg shadow-[var(--accent-fill)]/20"
          >
            Start a project
            <span aria-hidden className="btn-arrow">→</span>
          </Link>
          <Link
            href="/projects"
            className="btn-outline inline-flex items-center gap-2 rounded-lg border-2 border-[var(--accent-weak)] text-[var(--accent)] font-semibold px-6 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
          >
            View Projects
            <span aria-hidden className="btn-arrow">↘</span>
          </Link>
          <Link
            href="/experience"
            className="link-sweep inline-flex items-center py-2 font-medium text-[var(--accent)]"
          >
            Experience
          </Link>
        </motion.div>

        <motion.div {...settle(0.2)}>
          <GlassCard className="p-6 mt-10">
            <p className="text-base sm:text-lg text-slate-600 dark:text-grayTone leading-relaxed">
              With 5+ years shipping Web3 products, from smart contracts and
              SDKs to block explorers and AI agents, I pair technical depth with
              a knack for turning complex systems into developer‑friendly
              tools. Right now I&apos;m exploring AI‑assisted DeFi agents and
              decentralized infrastructure.{" "}
              <Link
                href="/#contact"
                className="text-[var(--accent)] font-medium underline underline-offset-2 decoration-[var(--accent-weak)] hover:decoration-2 hover:decoration-[var(--accent)]"
              >
                Let&apos;s connect!
              </Link>
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
