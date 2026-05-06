import { useEffect, useRef } from "react";

/**
 * Attaches an IntersectionObserver to every element with class `.reveal`,
 * `.reveal-left`, `.reveal-right`, or `.reveal-scale` inside the component
 * tree, adding `revealed` when they enter the viewport.
 */
export function useScrollReveal(deps: unknown[] = []) {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Observe all reveal elements in the document (global, simple approach)
    const selector = ".reveal, .reveal-left, .reveal-right, .reveal-scale";
    const els = document.querySelectorAll<HTMLElement>(selector);

    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => {
      el.classList.remove("revealed");
      observer.observe(el);
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return containerRef;
}
