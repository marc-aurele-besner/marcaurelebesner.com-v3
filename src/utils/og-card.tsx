import { ImageResponse } from "next/og";
import { ogImageSize, siteConfig } from "@/config/site";

/**
 * Social card "D · Settling field": a loose cloud of dots on the left settles into
 * an even lattice on the right, mirroring the hero's point field.
 * Shared by opengraph-image and twitter-image so both cards stay identical.
 */

export const ogImageAlt = `A scattered cloud of light dots settling into an even grid on near-black, above the name ${siteConfig.name}, ${siteConfig.role}.`;

const INK = "#ededed";
const MUTED = "#8f8f8f";
const BG = "#0e0e0e";

type Dot = { x: number; y: number; o: number };

const ease = (t: number) => {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
};
const round = (n: number) => Math.round(n * 10) / 10;

/** Deterministic dots (seeded PRNG) so the card is identical on every render. */
export function settlingFieldDots(): Dot[] {
  let s = 7;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const gauss = () => {
    let u = 0;
    while (!u) u = rand();
    const v = rand();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };

  const cols = 44;
  const rows = 11;
  const [x0, x1, y0, y1] = [200, 1132, 76, 356];
  const dots: Dot[] = [];
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const t = c / (cols - 1);
      const e = ease((t - 0.12) / 0.7);
      const cx = 420 + gauss() * 120 + Math.abs(gauss()) * 60;
      const cy = 216 + gauss() * 62;
      const lx = x0 + (x1 - x0) * t;
      const ly = y0 + ((y1 - y0) * r) / (rows - 1);
      dots.push({
        x: round(cx + (lx - cx) * e - 2),
        y: round(cy + (ly - cy) * e - 2),
        o: round(0.42 + 0.36 * e),
      });
    }
  }
  return dots;
}

/** The M monogram, top left on every card. */
function Mark() {
  return (
    <svg
      viewBox="0 0 64 64"
      width="44"
      height="44"
      style={{ position: "absolute", left: 64, top: 64 }}
    >
      <path
        fill={INK}
        fillRule="evenodd"
        d="M6 4 H58 V60 H6 Z M18 46 V18 H24 L32 32 L40 18 H46 V46 H40 V30 L32 42 L24 30 V46 Z"
      />
    </svg>
  );
}

export function renderOgCard() {
  const dots = settlingFieldDots();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: BG,
          color: INK,
        }}
      >
        {dots.map((d, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: d.x,
              top: d.y,
              width: 4,
              height: 4,
              borderRadius: 2,
              background: INK,
              opacity: d.o,
            }}
          />
        ))}
        <Mark />
        <div
          style={{
            position: "absolute",
            left: 64,
            bottom: 64,
            width: 1072,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 76,
                fontWeight: 500,
                lineHeight: 0.98,
                letterSpacing: "-0.05em",
              }}
            >
              {siteConfig.name}
            </div>
            <div
              style={{
                marginTop: 16,
                fontSize: 32,
                fontWeight: 500,
                color: MUTED,
                letterSpacing: "-0.025em",
              }}
            >
              {siteConfig.role}
            </div>
          </div>
          <div style={{ fontSize: 24, color: MUTED }}>{new URL(siteConfig.url).host}</div>
        </div>
      </div>
    ),
    ogImageSize
  );
}

/** Card for a note or an expertise page: the title is the picture. */
export function renderTitleCard(eyebrow: string, title: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          position: "relative",
          padding: 64,
          background: BG,
          color: INK,
        }}
      >
        <Mark />
        <div style={{ position: "absolute", right: 64, top: 70, fontSize: 24, color: MUTED }}>{eyebrow}</div>
        <div
          style={{
            display: "flex",
            maxWidth: 1040,
            fontSize: title.length > 48 ? 68 : 84,
            fontWeight: 500,
            lineHeight: 1.04,
            letterSpacing: "-0.045em",
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: 56,
            fontSize: 24,
            color: MUTED,
          }}
        >
          <span>{siteConfig.name}</span>
          <span>{new URL(siteConfig.url).host}</span>
        </div>
      </div>
    ),
    ogImageSize,
  );
}
