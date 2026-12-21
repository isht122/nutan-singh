"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data";
import Reveal from "./Reveal";

// About section: short, friendly story plus three highlight cards.
export default function About() {
  const { about } = siteData;

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {about.label}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            {about.heading}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Friendly story text */}
          <Reveal delay={0.08} className="space-y-4 lg:col-span-7">
            {about.paragraphs.map((text, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-text-muted sm:text-[17px]"
              >
                {text}
              </p>
            ))}
          </Reveal>

          {/* Compact highlight cards */}
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {about.highlights.map((item, index) => (
              <Reveal key={item.label} delay={0.12 + index * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="glow-card rounded-2xl border border-border bg-surface p-5 shadow-sm"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-2xl font-bold tracking-tight text-primary">
                      {item.value}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wide text-secondary">
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-text-muted">
                    {item.detail}
                  </p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
