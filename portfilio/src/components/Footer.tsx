import { ArrowUp } from "lucide-react";
import { personalInfo, socialLinks } from "@/data/profile";

export function Footer() {
  return (
    <footer className="bg-espresso py-10 text-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-serif text-lg text-ivory">{personalInfo.name}</p>
          <p className="mt-1 text-xs text-cream/70">
            &copy; 2026 {personalInfo.name} · {personalInfo.positioning}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-cream/75 transition-colors hover:text-champagne"
            >
              {link.name}
            </a>
          ))}

          <a
            href="#home"
            aria-label="Back to top"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-cream/25 px-3.5 py-2 text-xs font-medium text-cream transition-colors hover:border-champagne hover:text-champagne"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
