"use client";

import { socialLinks } from "@/config/site";
import { trackSocialLink } from "@/utils/analytics";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import GlassCard from "./GlassCard";
import SectionHeading from "./SectionHeading";
import ContactForm from "./ContactForm";

interface ContactProps {
  /**
   * When true, the section is treated as a teaser on the homepage and
   * a link to the dedicated `/contact` page is shown. The dedicated
   * `/contact` page renders the full content without the teaser link.
   */
  teaser?: boolean;
}

export default function Contact({ teaser = false }: ContactProps) {
  const reduceMotion = useReducedMotion();
  // On /contact this section is the page itself: show it on the first frame (LCP). Only the home teaser reveals on scroll.
  const skipReveal = reduceMotion || !teaser;
  return (
    <motion.section
      id={teaser ? "contact" : undefined}
      aria-labelledby="contact-title"
      className="scroll-mt-28 py-16"
      initial={skipReveal ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        initial={skipReveal ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <SectionHeading eyebrow="Contact" as={teaser ? "h2" : "h1"}>
          <span id="contact-title">Get in touch</span>
        </SectionHeading>
        <p className="text-slate-600 dark:text-grayTone max-w-2xl text-lg mt-3 leading-relaxed">
          I'm open to collaborating on interesting projects, discussing Web3, or
          exploring new opportunities. Send me a message directly or reach out via social media.
        </p>
        {teaser && (
          <p className="mt-3 text-sm text-slate-500 dark:text-grayTone/80">
            Looking for response-time and FAQ details?{" "}
            <Link
              href="/contact"
              className="text-[var(--accent)] underline underline-offset-2 hover:decoration-2"
            >
              See the full contact page
            </Link>
            .
          </p>
        )}
      </motion.div>

      <ContactForm />

      <div className="mt-8">
        <p className="text-sm text-slate-500 dark:text-gray-400 mb-4">Or connect with me on:</p>
        <GlassCard className="p-6 lg:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {socialLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.platform}
                  href={link.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  onClick={() => trackSocialLink(link.platform, link.href)}
                  initial={skipReveal ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-4 rounded-lg border-2 border-black/10 dark:border-white/10 bg-white/40 dark:bg-white/5 px-6 py-4 text-slate-600 dark:text-grayTone hover:text-[var(--accent)] hover:border-[var(--accent)] hover:bg-[var(--accent-bg-weak)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2"
                >
                  <Icon className="text-2xl flex-shrink-0 transition-transform group-hover:scale-110" />
                  <span className="font-medium text-lg">{link.label}</span>
                  <span className="ml-auto text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    ↗
                  </span>
                </motion.a>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </motion.section>
  );
}