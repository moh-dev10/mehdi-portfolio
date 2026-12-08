"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    const frameId = requestAnimationFrame(() => setEnabled(true));

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let raf = 0;

    const tick = () => {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    const handleMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target;
      if (target instanceof Element) {
        if (target.closest('[data-cursor="inspect"]')) {
          setCursorMode("inspect");
        } else if (target.closest("a, button, [role='button']")) {
          setCursorMode("interactive");
        } else {
          setCursorMode("default");
        }
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          cursorMode === "inspect"
            ? "size-16 border-accent bg-accent text-accent-fg shadow-md"
            : cursorMode === "interactive"
              ? "size-8 border-accent/60 bg-accent-soft"
              : "size-5 border-border-strong bg-transparent"
        }`}
      >
        {cursorMode === "inspect" && (
          <span className="mono text-[10px] font-semibold tracking-wider uppercase">
            View
          </span>
        )}
      </div>
    </div>
  );
}
