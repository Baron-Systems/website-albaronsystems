"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Returns 0→1 progress as the element travels through the viewport —
 * 0 when its top reaches 85% of the viewport height, 1 at 25%.
 * Drives scroll-linked transformations without pinning.
 */
export default function useScrollProgress(
  ref: RefObject<HTMLElement | null>
) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setProgress(
        Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.6)))
      );
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref]);

  return progress;
}
