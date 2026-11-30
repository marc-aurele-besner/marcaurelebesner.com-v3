"use client";

import { motion, useReducedMotion } from "framer-motion";
import { experiences } from "@/config/experience";
import { ExperienceCard } from "./ExperienceCard";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const reduceMotion = useReducedMotion();
  const web3Experiences = experiences.filter((exp) => exp.isWeb3);
  const otherExperiences = experiences.filter((exp) => !exp.isWeb3);

  return (
    <motion.section
      id="experience"
      className="w-full py-16 scroll-mt-28"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="w-full max-w-4xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <SectionHeading eyebrow="Career">Experience</SectionHeading>
          <p className="text-slate-600 dark:text-grayTone mt-3 text-lg max-w-2xl">
            Building Web3 products and contributing to the blockchain ecosystem.
          </p>
        </motion.div>

        <div className="space-y-6">
          {web3Experiences.map((experience, index) => (
            <motion.div
              key={experience.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ExperienceCard {...experience} />
            </motion.div>
          ))}

          {otherExperiences.length > 0 && (
            <>
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="pt-4"
              >
                <SectionHeading>Earlier Experience</SectionHeading>
              </motion.div>
              {otherExperiences.map((experience, index) => (
                <motion.div
                  key={experience.slug}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (web3Experiences.length + index) * 0.1 }}
                >
                  <ExperienceCard {...experience} minimal />
                </motion.div>
              ))}
            </>
          )}
        </div>
      </div>
    </motion.section>
  );
}
