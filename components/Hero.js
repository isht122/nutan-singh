"use client";

import { motion } from "framer-motion";
import { siteData } from "@/data";
import { Icon } from "./Icons";

// Hero section: shows your name, one line about what you build, and two main buttons.
export default function Hero() {
  const { hero } = siteData;

  return (
    <section className="relative overflow-hidden py-24 sm:py-32 lg:py-36">
      {/* Soft dotted grid background */}
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_78%)]" />

      {/* Gentle teal & orchid glow blobs for calm visual depth */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute top-28 right-10 h-60 w-60 rounded-full bg-secondary/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-4 py-1.5 text-xs font-medium text-text-muted shadow-sm backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          {hero.badge}
        </motion.div>

        {/* Main Name Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-4xl font-extrabold tracking-tight text-text sm:text-6xl lg:text-7xl"
        >
          <span className="block text-xl font-medium tracking-normal text-text-muted sm:text-2xl">
            {hero.greeting}
          </span>
          <span className="mt-2 block bg-gradient-to-r from-text via-primary to-secondary bg-clip-text text-transparent">
            {hero.name}
          </span>
        </motion.h1>

        {/* One clear line about what you build */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg"
        >
          {hero.tagline}
        </motion.p>

        {/* Primary and Secondary Call-to-Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24 }}
          className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
        >
          <a
            href={hero.primaryButton.href}
            className="glow-btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-contrast shadow-md hover:-translate-y-0.5 hover:bg-primary-hover sm:w-auto"
          >
            {hero.primaryButton.label}
            <Icon name="arrowRight" className="h-4 w-4" />
          </a>

          <a
            href={hero.secondaryButton.href}
            className="glow-btn inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface px-7 py-3.5 text-sm font-semibold text-text shadow-sm hover:-translate-y-0.5 hover:border-secondary hover:text-secondary dark:hover:border-primary dark:hover:text-primary sm:w-auto"
          >
            <Icon name="mail" className="h-4 w-4" />
            {hero.secondaryButton.label}
          </a>
        </motion.div>

        {/* Subtle three-item summary strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-text-muted sm:text-sm"
        >
          {hero.quickInfo.map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
