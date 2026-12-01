/**
 * Contact "seal" effect: once a message is sent, its text breaks into points that
 * fold into a glowing block, which then snaps into the last slot of a small chain.
 * Plain WebGL on a temporary overlay canvas; it does nothing (and resolves at once)
 * when motion is reduced, WebGL is unavailable, or there is no text to sample.
 */

export type SealField = { el: HTMLElement; text: string; multiline?: boolean };

/** SHA-256 of the text as hex, with an FNV fallback where SubtleCrypto is unavailable. */
export async function sha256Hex(text: string): Promise<string> {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    let h = 2166136261;
    for (const c of text) {
      h ^= c.codePointAt(0) ?? 0;
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h.toString(16).padStart(8, "0").repeat(8);
  }
}

/** "0x4088…dd7b" */
export function shortHash(hex: string): string {
  return `0x${hex.slice(0, 4)}…${hex.slice(-4)}`;
}

/** "14:02" in Montreal time. */
export function montrealTime(date: Date): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Renders the fields' text to an offscreen canvas laid out like the form and returns
 * the inked pixels as [x, y, x, y, ...] relative to the container's top-left corner.
 */
export function captureTextPoints(container: HTMLElement, fields: SealField[]): Float32Array {
  const box = container.getBoundingClientRect();
  const canvas = document.createElement("canvas");
  canvas.width = Math.ceil(box.width);
  canvas.height = Math.ceil(box.height);
  let ctx: CanvasRenderingContext2D | null;
  try {
    ctx = canvas.getContext("2d", { willReadFrequently: true });
  } catch {
    ctx = null;
  }
  if (!ctx || !canvas.width || !canvas.height) return new Float32Array();

  ctx.fillStyle = "#000";
  ctx.textBaseline = "middle";
  for (const { el, text, multiline } of fields) {
    if (!text.trim()) continue;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const size = parseFloat(cs.fontSize) || 16;
    const lineHeight = parseFloat(cs.lineHeight) || size * 1.5;
    const padLeft = parseFloat(cs.paddingLeft) || 0;
    const padRight = parseFloat(cs.paddingRight) || 0;
    const padTop = parseFloat(cs.paddingTop) || 0;
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const lines: string[] = [];
    if (multiline) {
      for (const para of text.split("\n")) {
        let line = "";
        for (const word of para.split(/\s+/)) {
          const next = line ? `${line} ${word}` : word;
          if (line && ctx.measureText(next).width > r.width - padLeft - padRight) {
            lines.push(line);
            line = word;
          } else line = next;
        }
        lines.push(line);
      }
    } else lines.push(text);
    const max = multiline ? Math.max(1, Math.floor((r.height - padTop * 2) / lineHeight)) : 1;
    for (let k = 0; k < Math.min(max, lines.length); k++) {
      const y = multiline ? r.top - box.top + padTop + lineHeight * (k + 0.5) : r.top - box.top + r.height / 2;
      ctx.fillText(lines[k], r.left - box.left + padLeft, y);
    }
  }

  const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const out: number[] = [];
  for (let y = 0; y < canvas.height; y++)
    for (let x = 0; x < canvas.width; x++) if (data[(y * canvas.width + x) * 4 + 3] > 110) out.push(x, y);
  return new Float32Array(out);
}

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

// the 12 edges of a unit cube, as [x0, y0, z0, x1, y1, z1]
const EDGES = [
  [0, 0, 0, 1, 0, 0], [0, 1, 0, 1, 1, 0], [0, 0, 1, 1, 0, 1], [0, 1, 1, 1, 1, 1],
  [0, 0, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [0, 0, 1, 0, 1, 1], [1, 0, 1, 1, 1, 1],
  [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 0, 1], [0, 1, 0, 0, 1, 1], [1, 1, 0, 1, 1, 1],
];

/** A point on an isometric cube centred at (cx, cy) with side `size`, turned by `phi` around the vertical axis. */
function cubePoint(i: number, u: number, cx: number, cy: number, size: number, phi: number): [number, number] {
  const e = EDGES[i % 12];
  const px = e[0] + (e[3] - e[0]) * u - 0.5;
  const py = e[1] + (e[4] - e[1]) * u - 0.5;
  const pz = e[2] + (e[5] - e[2]) * u - 0.5;
  const c = Math.cos(phi);
  const s = Math.sin(phi);
  const rx = px * c - py * s;
  const ry = px * s + py * c;
  return [cx + (rx - ry) * 0.866 * size, cy + (rx + ry) * 0.5 * size - pz * size];
}

/** Resolves a CSS colour expression such as `var(--accent)` to [r, g, b] in 0..1. */
function resolveColor(expr: string): [number, number, number] {
  const probe = document.createElement("span");
  probe.style.color = expr;
  document.body.appendChild(probe);
  const rgb = (getComputedStyle(probe).color.match(/\d+(\.\d+)?/g) ?? ["0", "0", "0"]).map(Number);
  probe.remove();
  return [rgb[0] / 255, rgb[1] / 255, rgb[2] / 255];
}

const VERTEX = `attribute vec4 aP;uniform vec2 uR;uniform float uDpr;uniform mediump float uGlow;varying mediump float vA;
void main(){vec2 p=aP.xy/uR*2.-1.;gl_Position=vec4(p.x,-p.y,0.,1.);gl_PointSize=aP.w*(1.+3.*uGlow)*uDpr;vA=aP.z;}`;
const FRAGMENT = `precision mediump float;uniform vec3 uInk;uniform float uGlow;varying float vA;
void main(){float r=length(gl_PointCoord-.5);if(r>.5)discard;float c=.5/(1.+3.*uGlow);float core=smoothstep(c,c*.55,r);
float halo=uGlow*pow(1.-r*2.,2.)*.35;gl_FragColor=vec4(uInk,vA*clamp(core+halo,0.,1.));}`;

export type PlaySealOptions = {
  /** Element the text was captured from; the block forms over its centre. */
  container: HTMLElement;
  /** Output of captureTextPoints for that container. */
  points: Float32Array;
  /** Element the block snaps into at the end. */
  slot: HTMLElement;
  /** Called when the block lands in the slot. */
  onSnap?: () => void;
};

/** Plays the effect; resolves when it ends. onSnap always runs exactly once. */
export function playSeal({ container, points, slot, onSnap }: PlaySealOptions): Promise<void> {
  let snapped = false;
  const snap = () => {
    if (!snapped) {
      snapped = true;
      onSnap?.();
    }
  };
  const sources = points.length / 2;
  if (prefersReducedMotion() || !sources) {
    snap();
    return Promise.resolve();
  }

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { position: "fixed", inset: "0", width: "100%", height: "100%", zIndex: "60", pointerEvents: "none" });
  const gl = canvas.getContext("webgl", { premultipliedAlpha: false, alpha: true, antialias: true });
  if (!gl) {
    snap();
    return Promise.resolve();
  }

  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    snap();
    return Promise.resolve();
  }
  gl.useProgram(program);
  document.body.appendChild(canvas);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  gl.viewport(0, 0, canvas.width, canvas.height);
  const u = (name: string) => gl.getUniformLocation(program, name);
  gl.uniform2f(u("uR"), window.innerWidth, window.innerHeight);
  gl.uniform1f(u("uDpr"), dpr);
  const uGlow = u("uGlow");
  gl.uniform3f(u("uInk"), ...resolveColor("var(--accent)"));
  // additive light reads as a glow on the dark theme; plain alpha on the light one
  const dark = document.documentElement.classList.contains("dark");
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, dark ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);

  const N = 1400;
  const buffer = new Float32Array(N * 4);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, buffer.byteLength, gl.DYNAMIC_DRAW);
  const loc = gl.getAttribLocation(program, "aP");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);

  // per point: where it starts in the text, how it curves on the way, when it leaves, where on the cube it lands
  const start = new Float32Array(N * 2);
  const bend = new Float32Array(N * 2);
  const delay = new Float32Array(N);
  const along = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const k = Math.floor(Math.random() * sources);
    start[i * 2] = points[k * 2] + (Math.random() - 0.5) * 0.8;
    start[i * 2 + 1] = points[k * 2 + 1] + (Math.random() - 0.5) * 0.8;
    bend[i * 2] = (Math.random() - 0.5) * 170;
    bend[i * 2 + 1] = -20 - Math.random() * 110;
    delay[i] = Math.random() * 0.35;
    along[i] = (Math.floor(i / 12) + Math.random()) / Math.ceil(N / 12);
  }

  return new Promise((resolve) => {
    const t0 = performance.now() / 1000;
    const frame = (nowMs: number) => {
      const e = nowMs / 1000 - t0;
      const r = container.getBoundingClientRect();
      const s = slot.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const sx = s.left + s.width / 2;
      const sy = s.top + s.height / 2;
      // 0-0.35s break apart, 0.35-1.6s fold into a cube, 1.6-2.4s glow, 2.4-3.1s fly into the slot, then fade
      const q = ease(clamp01((e - 2.4) / 0.7));
      const bx = cx + (sx - cx) * q;
      const by = cy + (sy - cy) * q;
      const size = 58 + (Math.max(8, s.width * 0.7) - 58) * q;
      const phi = 0.55 * Math.max(0, e - 0.8);
      gl.uniform1f(uGlow, e < 1.6 ? 0 : e < 2.4 ? Math.sin((Math.PI * (e - 1.6)) / 0.8) * 0.9 + (0.25 * (e - 1.6)) / 0.8 : 0.25 * (1 - q));
      if (e >= 3.1) snap();
      const fade = e < 3.1 ? 1 : Math.max(0, 1 - (e - 3.1) / 0.3);
      for (let i = 0; i < N; i++) {
        const x0 = r.left + start[i * 2];
        const y0 = r.top + start[i * 2 + 1];
        const [ex, ey] = cubePoint(i, along[i], bx, by, size, phi);
        let x: number;
        let y: number;
        let pt: number;
        if (e < 0.35) {
          const j = (e / 0.35) * 1.5;
          x = x0 + Math.sin(e * 40 + i) * j;
          y = y0 + Math.cos(e * 37 + i * 1.3) * j;
          pt = 1.5;
        } else {
          const p = ease(clamp01((e - 0.35 - delay[i]) / 0.95));
          const a = 1 - p;
          const mx = (x0 + ex) / 2 + bend[i * 2];
          const my = (y0 + ey) / 2 + bend[i * 2 + 1];
          x = a * a * x0 + 2 * a * p * mx + p * p * ex;
          y = a * a * y0 + 2 * a * p * my + p * p * ey;
          pt = 1.5 + 0.7 * p;
        }
        const o = i * 4;
        buffer[o] = x;
        buffer[o + 1] = y;
        buffer[o + 2] = 0.9 * fade;
        buffer[o + 3] = pt * (1 - 0.4 * q);
      }
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, buffer);
      gl.drawArrays(gl.POINTS, 0, N);
      if (e > 3.4) {
        canvas.remove();
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        snap();
        resolve();
        return;
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
}
