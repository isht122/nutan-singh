"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteData } from "@/data";
import Reveal from "./Reveal";
import { Icon } from "./Icons";

// Top banner for each project card:
// - Fixed 16:10 ratio so every banner keeps the same shape on every screen size.
// - Shows the preview image using next/image with fill (never stretched, no hover zoom).
// - Falls back to the soft gradient + icon banner if there is no preview image (or it fails to load).
function ProjectBanner({ project }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showPreview = Boolean(project.preview) && !imageFailed;
  const showCenteredPreview =
    project.title === "Step Counter" || project.previewPosition === "center";

  return (
    <div
      className={`relative aspect-[16/10] w-full flex items-center justify-center overflow-hidden ${project.accent}`}
    >
      {showPreview ? (
        <Image
          src={project.preview}
          alt={`${project.title} preview`}
          fill
          quality={90}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          loading="lazy"
          onError={() => setImageFailed(true)}
          className={
            showCenteredPreview
              ? "object-contain object-center p-2"
              : "object-cover object-left-top"
          }
        />
      ) : (
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface/85 shadow-sm backdrop-blur transition-transform duration-300 group-hover:scale-110">
          <Icon name={project.icon} className={`h-7 w-7 ${project.iconColor}`} />
        </div>
      )}
    </div>
  );
}

// Projects section: displays cards with title, description, Live button, and GitHub button.
export default function Projects() {
  const { projects } = siteData;

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {projects.label}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-text sm:text-4xl">
            {projects.heading}
          </h2>
          <p className="mt-3 text-base text-text-muted">
            {projects.subtitle}
          </p>
        </Reveal>

        {/* Responsive project card grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.items.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.06} className="h-full">
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="glow-card group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
              >
                {/* Soft teal + orchid gradient header (with preview image when set) */}
                <ProjectBanner project={project} />

                {/* Card content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold tracking-tight text-text">
                    {project.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">
                    {project.description}
                  </p>

                  {/* Small tech tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-secondary-soft px-2.5 py-0.5 text-[11px] font-medium text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Live & GitHub buttons (only shown when each URL exists) */}
                  {(project.liveUrl?.trim() || project.githubUrl?.trim()) && (
                    <div className="mt-5 flex items-center gap-2.5 border-t border-border pt-4">
                      {project.liveUrl?.trim() && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glow-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-contrast hover:bg-primary-hover"
                        >
                          {projects.liveButtonLabel}
                          <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {project.githubUrl?.trim() && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="glow-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-surface-subtle px-3.5 py-2 text-xs font-semibold text-text hover:border-secondary hover:text-secondary dark:hover:border-primary dark:hover:text-primary"
                        >
                          <Icon name="github" className="h-3.5 w-3.5" />
                          {projects.githubButtonLabel}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
