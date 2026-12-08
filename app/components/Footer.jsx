import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background-soft py-12 text-xs text-muted">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          {/* Personal Brand & Availability */}
          <div className="max-w-sm">
            <a
              href="#hero"
              className="text-base font-bold tracking-tight text-foreground transition-colors hover:text-accent"
            >
              Mehdi<span className="text-accent">.</span>
            </a>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Second-year Data Science student at USTHB, Algiers. Available for 2026 summer internships and collaborative research.
            </p>
          </div>

          {/* Direct Contact & Social Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium">
            <a
              href="mailto:mehdi.datasci@outlook.com"
              className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent"
            >
              <span>mehdi.datasci@outlook.com</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              LinkedIn
            </a>

            <a
              href="#hero"
              className="inline-flex items-center gap-1 font-semibold text-foreground transition-colors hover:text-accent"
              aria-label="Back to top of page"
            >
              <span>Back to top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Section Nav */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-2">
            <span>© {currentYear} Mehdi</span>
            <span aria-hidden="true">·</span>
            <span>
              Built with{" "}
              <a
                href="https://www.instagram.com/mohdev10/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent"
              >
                moh-dev10
              </a>
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-muted-2" aria-label="Footer navigation">
            <a href="#projects" className="transition-colors hover:text-foreground">
              Projects
            </a>
            <a href="#case" className="transition-colors hover:text-foreground">
              Case Study
            </a>
            <a href="#about" className="transition-colors hover:text-foreground">
              About
            </a>
            <a href="#skills" className="transition-colors hover:text-foreground">
              Skills
            </a>
            <a href="#education" className="transition-colors hover:text-foreground">
              Education
            </a>
            <a href="#contact" className="transition-colors hover:text-foreground">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
