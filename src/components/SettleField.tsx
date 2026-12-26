"use client";

import { type FieldData, fieldShape, type Point, seededRandom, type SlotKind } from "@/utils/fieldShapes";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

const ease = (t: number) => {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
};

type Slot = { kind: SlotKind; x: number; y: number; w: number; h: number };

/** Where the field draws a shape. The label tells people who cannot see the drawing what it shows. */
export function FieldSlot({ kind, label }: { kind: SlotKind; label: string }) {
  return <div className="slot" data-slot={kind} role="img" aria-label={label} />;
}

/**
 * The point field behind the home page: from probable to provable. A loose cloud in the
 * hero settles into the data of each chapter as you scroll: a square per project, a bar
 * per role, a cluster per topic, a square per package, one block at the end. With
 * reduced motion each shape stands still in its own slot.
 */
export default function SettleField({ data }: { data: FieldData }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const redrawRef = useRef<() => void>(() => {});
  const { resolvedTheme } = useTheme();
  const key = JSON.stringify(data);

  useEffect(() => {
    const cv = canvasRef.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const parsed: FieldData = JSON.parse(key);
    const random = seededRandom(3);
    const noise = Array.from({ length: 1500 }, () => [random(), random(), random(), random()]);
    const shapes = new Map<string, Point[]>();
    const shapeOf = (kind: SlotKind, n: number) => {
      const id = `${kind} ${n}`;
      if (!shapes.has(id)) shapes.set(id, fieldShape(kind, n, parsed));
      return shapes.get(id)!;
    };
    let raf = 0;

    const draw = () => {
      raf = 0;
      const W = document.documentElement.clientWidth;
      const H = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
        cv.style.width = `${W}px`;
        cv.style.height = `${H}px`;
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      g.fillStyle = getComputedStyle(cv).color;
      const n = W < 820 ? 800 : 1500;
      const slots: Slot[] = [...document.querySelectorAll<HTMLElement>("[data-slot]")].map((el) => {
        const r = el.getBoundingClientRect();
        return { kind: el.dataset.slot as SlotKind, x: r.left, y: r.top, w: r.width, h: r.height };
      });
      if (slots.length === 0) return;

      const dot = (x: number, y: number, i: number, alpha: number) => {
        if (y < -4 || y > H + 4) return;
        const size = 1.5 + noise[i][3] * 1.3;
        g.globalAlpha = (0.35 + noise[i][1] * 0.6) * alpha;
        g.fillRect(x, y, size, size);
      };

      if (still) {
        for (const s of slots) {
          if (s.y > H || s.y + s.h < 0) continue;
          shapeOf(s.kind, n).forEach(([px, py], i) => dot(s.x + px * s.w, s.y + py * s.h, i, 1));
        }
        return;
      }

      // the two slots around the middle of the screen, and how far we are between them
      const center = (s: Slot) => s.y + s.h / 2 - H / 2;
      let a = 0;
      while (a < slots.length - 1 && center(slots[a + 1]) <= 0) a++;
      const from = slots[a];
      const to = slots[Math.min(a + 1, slots.length - 1)];
      const t = from === to || center(from) > 0 ? 0 : -center(from) / (center(to) - center(from));
      const pa = shapeOf(from.kind, n);
      const pb = shapeOf(to.kind, n);
      const now = performance.now() / 1000;
      for (let i = 0; i < n; i++) {
        const r = noise[i];
        const q = ease((t - 0.2 - r[2] * 0.24) / 0.4);
        const mid = q * (1 - q) * 4;
        let ax = from.x + pa[i][0] * from.w;
        let ay = from.y + pa[i][1] * from.h;
        if (from.kind === "cloud") {
          ax += Math.sin(now * 0.5 + r[3] * 40) * 7;
          ay += Math.cos(now * 0.42 + r[2] * 40) * 7;
        }
        const x = ax + (to.x + pb[i][0] * to.w - ax) * q + (r[3] - 0.5) * 180 * mid;
        const y = ay + (to.y + pb[i][1] * to.h - ay) * q + (r[0] - 0.5) * 90 * mid;
        dot(x, y, i, 1 - mid * 0.55);
      }
      // only the cloud drifts by itself; everything else moves with the scroll
      if (from.kind === "cloud" && t < 0.8 && !document.hidden) ask();
    };
    const ask = () => {
      raf ||= requestAnimationFrame(draw);
    };
    redrawRef.current = ask;
    ask();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    document.addEventListener("visibilitychange", ask);
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(ask);
    ro?.observe(document.body);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
      document.removeEventListener("visibilitychange", ask);
      ro?.disconnect();
      redrawRef.current = () => {};
    };
  }, [key]);

  // the body colour eases between themes over 0.4s; draw now and once it settles
  useEffect(() => {
    redrawRef.current();
    const id = window.setTimeout(() => redrawRef.current(), 450);
    return () => window.clearTimeout(id);
  }, [resolvedTheme]);

  return (
    <div className="field" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
