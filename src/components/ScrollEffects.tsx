"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const clamp = (n: number) => Math.max(0, Math.min(1, n));

/**
 * Progress of an element from its position in the viewport, 0 to 1.
 * in: from entering at the bottom until it is 42% of the way up.
 * pin: over the 40vh of extra height that `.case-pin` holds its plate for.
 */
export function scrollProgress(kind: string, top: number, viewport: number, headerH: number): number {
  if (kind === "pin") return clamp((headerH - top) / (viewport * 0.4));
  return clamp((viewport - top) / (viewport * 0.42));
}

/**
 * Sets `--p` on every `[data-fx]` element from the scroll position alone, so nothing
 * replays or hides: CSS defaults to the finished state without JavaScript or with
 * reduced motion.
 */
export default function ScrollEffects() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const pass = () => {
      raf = 0;
      const H = window.innerHeight;
      const headerH = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
      const rest = document.documentElement.scrollHeight - H - window.scrollY;
      const reads = [...document.querySelectorAll<HTMLElement>("[data-fx]")].map((el) => {
        const top = el.getBoundingClientRect().top;
        const kind = el.dataset.fx!;
        // what is on the first screen, or cannot scroll any higher, starts finished
        const done = kind === "in" && (top + window.scrollY < H * 0.92 || (rest < H * 0.2 && top < H));
        return [el, (done ? 1 : scrollProgress(kind, top, H, headerH)).toFixed(3)] as const;
      });
      for (const [el, p] of reads) if (el.style.getPropertyValue("--p") !== p) el.style.setProperty("--p", p);
    };
    const ask = () => {
      raf ||= requestAnimationFrame(pass);
    };
    pass();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    // filters and images change the height of the page without a scroll
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(ask);
    ro?.observe(document.body);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
      ro?.disconnect();
    };
  }, [pathname]);
  return null;
}
