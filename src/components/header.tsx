const HACKATHON_POST =
  "https://www.linkedin.com/feed/update/urn:li:activity:7519520675104071680/";

import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header>
      <ThemeToggle />
      <a
        href="#inicio"
        className="absolute sm:fixed top-4 left-4 z-50 text-base sm:text-lg font-bold tracking-tight transition-opacity hover:opacity-80"
      >
        thiago<span className="text-accent">akira</span>
      </a>

      <a
        href={HACKATHON_POST}
        target="_blank"
        rel="noopener noreferrer"
        className="group hidden sm:flex absolute left-1/2 -translate-x-1/2 top-5 z-10 items-center gap-1.5 whitespace-nowrap rounded-full bg-card px-3 py-1 text-xs text-muted ring-1 ring-line transition-all hover:-translate-y-0.5 hover:shadow-md"
      >
        <span aria-hidden>🏆</span>
        <span>
          <span className="font-semibold text-accent">2º lugar</span> no
          Hackathon Equatorial 2026
        </span>
        <span aria-hidden className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </a>
    </header>
  );
}
