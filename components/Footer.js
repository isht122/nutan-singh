import { siteData } from "@/data";
import { Icon } from "./Icons";

// Simple footer with copyright notice and a back-to-top link.
export default function Footer() {
  const { footer } = siteData;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/50 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <div>
          <p className="text-sm font-medium text-text">
            © {year} {footer.copyrightName}
          </p>
          <p className="mt-0.5 text-xs text-text-muted">
            {footer.text}
          </p>
        </div>

        <a
          href="#"
          className="glow-btn inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-text-muted hover:border-secondary hover:text-secondary dark:hover:border-primary dark:hover:text-primary"
        >
          {footer.backToTopLabel}
          <Icon name="arrowUp" className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
