"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data";
import Reveal from "./Reveal";
import { Icon } from "./Icons";

// Skills section: clean icon-style pill tags showing the tools you use.
export default function Skills() {
  const { skills } = siteData;

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-y border-border bg-surface/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {skills.label}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            {skills.heading}
          </h2>
          <p className="mt-3 text-base text-text-muted">
            {skills.subtitle}
          </p>
        </Reveal>

        {/* Responsive grid of icon-style skill tags */}
        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {skills.items.map((skill, index) => (
            <Reveal key={skill.name} delay={index * 0.04}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="glow-card group flex items-center gap-3.5 rounded-2xl border border-border bg-surface px-4 py-3.5 shadow-sm"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-secondary group-hover:text-white dark:group-hover:bg-primary dark:group-hover:text-primary-contrast">
                  <Icon name={skill.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-text">
                    {skill.name}
                  </p>
                  <p className="truncate text-xs text-text-muted">
                    {skill.note}
                  </p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
