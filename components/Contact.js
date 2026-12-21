"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { siteData } from "@/data";
import Reveal from "./Reveal";
import { Icon } from "./Icons";

// Contact section: email (with a handy copy button), phone, WhatsApp, and GitHub link.
export default function Contact() {
  const { contact } = siteData;
  const [copied, setCopied] = useState(false);

  // Copies the email address to the visitor's clipboard
  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback silently if the browser blocks clipboard access
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="glow-card relative overflow-hidden rounded-3xl border border-border bg-surface p-8 text-center shadow-sm sm:p-14">
            {/* Soft decorative background glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-secondary/10 blur-3xl dark:bg-primary/10" />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {contact.label}
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-text sm:text-4xl">
                {contact.heading}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-muted">
                {contact.message}
              </p>

              {/* Email, Call, WhatsApp & GitHub action buttons */}
              <div className="mt-8 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={`mailto:${contact.email}`}
                  className="glow-btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-contrast shadow-md hover:bg-primary-hover sm:w-auto"
                >
                  <Icon name="mail" className="h-4 w-4" />
                  {contact.email}
                </motion.a>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleCopyEmail}
                  className="glow-btn inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface-subtle px-5 py-3.5 text-sm font-semibold text-text hover:border-secondary hover:text-secondary dark:hover:border-primary dark:hover:text-primary sm:w-auto cursor-pointer"
                >
                  <Icon
                    name={copied ? "check" : "copy"}
                    className={`h-4 w-4 ${copied ? "text-primary" : ""}`}
                  />
                  {copied ? contact.copiedLabel : contact.copyLabel}
                </motion.button>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={contact.phoneLink}
                  aria-label={`${contact.phoneLabel} (${contact.phone})`}
                  title={contact.phone}
                  className="glow-btn inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface-subtle px-5 py-3.5 text-sm font-semibold text-text hover:border-secondary hover:text-secondary dark:hover:border-primary dark:hover:text-primary sm:w-auto"
                >
                  <Icon name="phone" className="h-4 w-4" />
                  <span>{contact.phoneLabel}</span>
                  <span className="font-normal opacity-80">({contact.phone})</span>
                </motion.a>

                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  href={contact.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glow-btn inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface-subtle px-5 py-3.5 text-sm font-semibold text-text hover:border-secondary hover:text-secondary dark:hover:border-primary dark:hover:text-primary sm:w-auto"
                >
                  <Icon name="whatsapp" className="h-4 w-4" />
                  {contact.whatsappLabel}
                </motion.a>
              </div>

              {/* GitHub profile link */}
              <div className="mt-6">
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-secondary dark:hover:text-primary"
                >
                  <Icon name="github" className="h-4 w-4" />
                  {contact.githubLabel}
                  <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
