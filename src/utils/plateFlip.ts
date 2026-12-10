/**
 * Plate transition between the work grid and a case study: the clicked plate grows
 * into the case-study plate (and shrinks back), while the screenshot inside keeps its
 * layout so nothing stretches. The source rect is kept in memory across a client-side
 * navigation; a full page load simply has none, and the page appears without it.
 */

export type PlateRect = {
  left: number;
  top: number;
  width: number;
  height: number;
  /** Screenshot offset and width as a percentage of the plate width. */
  imgLeftPct: number;
  imgWPct: number;
};

type Pending = { to: string; rect: PlateRect };

let pending: Pending | null = null;

export function measurePlate(plate: HTMLElement): PlateRect {
  const r = plate.getBoundingClientRect();
  const media = plate.querySelector("img,video");
  const i = media ? media.getBoundingClientRect() : r;
  return {
    left: r.left,
    top: r.top,
    width: r.width,
    height: r.height,
    imgLeftPct: r.width ? ((i.left - r.left) / r.width) * 100 : 6,
    imgWPct: r.width ? (i.width / r.width) * 100 : 88,
  };
}

/** Remember where a plate is before navigating; `to` is the destination slug, or "grid". */
export function rememberPlate(to: string, plate: HTMLElement | null): void {
  pending = plate ? { to, rect: measurePlate(plate) } : null;
}

/** The remembered rect for this destination, once. */
export function takePlate(to: string): PlateRect | null {
  if (!pending || pending.to !== to) return null;
  const { rect } = pending;
  pending = null;
  return rect;
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/** Animates a stand-in plate from `from` to the `to` plate, showing `imageSrc`. */
export function flipPlate(from: PlateRect, to: HTMLElement, imageSrc: string): void {
  if (prefersReducedMotion() || typeof Element.prototype.animate !== "function") return;
  const target = measurePlate(to);
  const ghost = document.createElement("div");
  ghost.className = "flip";
  ghost.setAttribute("aria-hidden", "true");
  ghost.style.background = getComputedStyle(to).backgroundColor;
  const img = document.createElement("img");
  img.src = imageSrc;
  img.alt = "";
  ghost.appendChild(img);
  document.body.appendChild(ghost);
  to.style.visibility = "hidden";
  const timing: KeyframeAnimationOptions = { duration: 820, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" };
  const px = (n: number) => `${n}px`;
  ghost.animate(
    [
      { left: px(from.left), top: px(from.top), width: px(from.width), height: px(from.height) },
      { left: px(target.left), top: px(target.top), width: px(target.width), height: px(target.height) },
    ],
    timing,
  );
  const done = () => {
    to.style.visibility = "";
    ghost.remove();
  };
  const anim = img.animate(
    [
      { left: `${from.imgLeftPct}%`, width: `${from.imgWPct}%` },
      { left: `${target.imgLeftPct}%`, width: `${target.imgWPct}%` },
    ],
    timing,
  );
  anim.onfinish = done;
  anim.oncancel = done;
}
