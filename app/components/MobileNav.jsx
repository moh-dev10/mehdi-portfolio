"use client";

import { useState, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const mobileLinks = [
  { name: "Projects", href: "#projects" },
  { name: "Case Study", href: "#case" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const handleClickOutside = (e) => {
      if (
        isOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.addEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex size-9 flex-col items-center justify-center gap-[5px] rounded-[2px] border border-border bg-surface md:hidden transition-colors hover:border-border-strong cursor-pointer"
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
      >
        <span
          className={`h-[1.5px] w-4 bg-foreground transition-transform duration-200 ${
            isOpen ? "translate-y-[6.5px] rotate-45" : ""
          }`}
        />
        <span
          className={`h-[1.5px] w-4 bg-foreground transition-opacity duration-200 ${
            isOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`h-[1.5px] w-4 bg-foreground transition-transform duration-200 ${
            isOpen ? "-translate-y-[6.5px] -rotate-45" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          onClick={closeMenu}
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[2px] md:hidden"
          aria-hidden="true"
        />
      )}

      <div
        ref={menuRef}
        className={`fixed top-[72px] right-4 left-4 z-40 rounded-[2px] border border-border-strong bg-surface p-3 shadow-lg transition-all duration-200 md:hidden ${
          isOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav className="flex flex-col divide-y divide-border-muted" aria-label="Mobile navigation">
          {mobileLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className="flex items-center justify-between px-3 py-3 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              <span>{link.name}</span>
              <ArrowUpRight size={14} className="text-muted-2" aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}