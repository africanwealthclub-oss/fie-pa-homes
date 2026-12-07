"use client";

import { useEffect, useRef } from "react";

/** Fades children in on scroll (transform/opacity only; respects reduced motion). */
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Safety net: content must never stay invisible if IntersectionObserver
    // never fires (headless renderers, odd viewports). Reveal regardless
    // after 1.2s — the animation is enhancement, not a gate.
    const fallback = setTimeout(() => el.classList.add("is-visible"), 1200);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            clearTimeout(fallback);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => {
      clearTimeout(fallback);
      io.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
