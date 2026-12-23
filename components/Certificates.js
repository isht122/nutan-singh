"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data";
import Reveal from "./Reveal";
import { Icon } from "./Icons";

// Certificates section: displays small cards with icon, title, issuer, year, and View button.
export default function Certificates() {
  const { certificates } = siteData;

  return (
    <section
      id="certificates"
      className="scroll-mt-20 border-y border-border bg-surface/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {certificates.label}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            {certificates.heading}
          </h2>
        </Reveal>

        {/* Responsive grid: 1 column on mobile, 2 on tablet, 3 on desktop */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.items.map((cert, index) => (
            <Reveal key={`${cert.title}-${cert.issuer}`} delay={index * 0.05} className="h-full">
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glow-card group flex h-full flex-col rounded-2xl border border-border bg-surface p-5 shadow-sm"
              >
                <div className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-secondary group-hover:text-white dark:group-hover:bg-primary dark:group-hover:text-primary-contrast">
                    <Icon name="certificate" className="h-5 w-5" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold leading-snug tracking-tight text-text">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-text-muted">
                      {cert.issuer} ·{" "}
                      <span className="text-secondary">{cert.year}</span>
                    </p>
                  </div>
                </div>

                {/* View button opens link or /certificates/ image in a new tab */}
                <div className="mt-auto pt-4">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-btn inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-border bg-surface-subtle px-3.5 py-2 text-xs font-semibold text-text hover:border-secondary hover:text-secondary dark:hover:border-primary dark:hover:text-primary"
                  >
                    {certificates.viewButtonLabel}
                    <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
