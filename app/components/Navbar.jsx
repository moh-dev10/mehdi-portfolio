"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import MobileNav from "./MobileNav";
import ThemeToggle from "./ThemeToggle";

export const navLinks = [
  { name: "Projects", href: "#projects" },
  { name: "Case Study", href: "#case" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const sectionIds = ["projects", "case", "about", "skills", "education", "contact"];
      const current = sectionIds.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom >= 140;
      });

      if (current) {
        setActiveSection(current === "skills" ? "about" : current);
      } else if (window.scrollY < 100) {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? "border-b border-border bg-background/92 backdrop-blur-md"
          : "border-b border-border-muted bg-background/80 backdrop-blur-sm"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#hero"
          className="text-base font-bold tracking-tight text-foreground whitespace-nowrap shrink-0 transition-colors hover:text-accent"
        >
          Mehdi<span className="text-accent">.</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.name}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? "text-foreground"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {link.name}
                <span
                  className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-accent transition-opacity duration-150 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle & primary contact action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeToggle />

          <a
            href="#contact"
            className="hidden md:inline-flex h-9 items-center gap-1.5 rounded-[2px] bg-accent px-4 text-xs font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover whitespace-nowrap shrink-0"
          >
            <span>Contact</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}