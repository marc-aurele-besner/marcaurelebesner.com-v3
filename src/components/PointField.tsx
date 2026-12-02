"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";

const VERTEX = `attribute vec3 aCloud;attribute vec2 aLat;attribute vec2 aMeta;
uniform float uP,uT,uAspect,uDpr;uniform vec2 uOrigin,uLatMin,uLatMax;
varying float vA;
void main(){
 float d=aMeta.x*.45;float p=smoothstep(d,d+.55,uP);p=p*p*(3.-2.*p);
 float ry=uT*.06+(1.-uP)*.6;
 vec3 c=aCloud;float cs=cos(ry),sn=sin(ry);c=vec3(c.x*cs-c.z*sn,c.y,c.x*sn+c.z*cs);
 c+=vec3(sin(uT*.5+aMeta.y),cos(uT*.4+aMeta.y*1.3),0.)*.012*(1.-p);
 float persp=1./(1.+c.z*.7);
 vec2 cloudPos=uOrigin+vec2(c.x*persp/uAspect,c.y*persp)*1.45;
 vec2 latPos=mix(uLatMin,uLatMax,aLat);
 latPos.y+=sin(uT*.6+aLat.x*6.)*.003;
 vec2 pos=mix(cloudPos,latPos,p);
 gl_Position=vec4(pos,0.,1.);
 gl_PointSize=mix(mix(2.0,2.8,aMeta.x)*persp,2.2,p)*uDpr;
 vA=mix(.5+.3*aMeta.x,.62,p);
}`;
const FRAGMENT = `precision mediump float;uniform vec3 uInk;varying float vA;
void main(){vec2 q=gl_PointCoord-.5;float r=length(q);if(r>.5)discard;gl_FragColor=vec4(uInk,vA*smoothstep(.5,.25,r));}`;

/**
 * The hero's point field: a cloud of possibilities (a skewed distribution with a long
 * tail, like the answers a model could give) that settles into a precise lattice as the
 * pinned hero scrolls by. Plain WebGL; hidden when WebGL is unavailable, static when
 * motion is reduced, paused when off screen or in a background tab.
 */
export default function PointField({ stageId }: { stageId: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const recolorRef = useRef<() => void>(() => {});
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const cv = canvasRef.current;
    const stage = document.getElementById(stageId);
    if (!cv || !stage) return;
    const gl = cv.getContext("webgl", { antialias: true, premultipliedAlpha: false, alpha: true });
    if (!gl) {
      cv.hidden = true;
      return;
    }
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const headerH = 68;
    const small = window.innerWidth < 700;
    // the lattice sits to the right of the copy on laptops, above it on phones
    const LMIN = small ? [-0.86, 0.42] : [0.44, -0.62];
    const LMAX = small ? [0.86, 0.9] : [0.94, 0.62];
    const regW = ((LMAX[0] - LMIN[0]) / 2) * window.innerWidth;
    const regH = ((LMAX[1] - LMIN[1]) / 2) * (window.innerHeight - headerH);
    const COLS = small ? 24 : 34;
    const ROWS = Math.max(6, Math.round(((COLS - 1) * regH) / regW) + 1);
    const N = COLS * ROWS;

    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const gauss = () => {
      let u = 0;
      let v = 0;
      while (!u) u = rnd();
      while (!v) v = rnd();
      return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
    };
    const cloud = new Float32Array(N * 3);
    const lat = new Float32Array(N * 2);
    const meta = new Float32Array(N * 2);
    for (let i = 0; i < N; i++) {
      lat[i * 2] = (i % COLS) / (COLS - 1);
      lat[i * 2 + 1] = Math.floor(i / COLS) / (ROWS - 1);
      // a dense core with a long tail: the most likely answer, then the rest
      const r = Math.abs(gauss());
      const a = rnd() * Math.PI * 2;
      const tail = rnd() < 0.25 ? 1.9 : 1;
      cloud[i * 3] = Math.cos(a) * r * 0.22 * tail + gauss() * 0.03;
      cloud[i * 3 + 1] = Math.sin(a) * r * 0.16 * tail;
      cloud[i * 3 + 2] = gauss() * 0.25;
      meta[i * 2] = rnd();
      meta[i * 2 + 1] = rnd() * 6.283;
    }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const pr = gl.createProgram()!;
    gl.attachShader(pr, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(pr, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
      cv.hidden = true;
      return;
    }
    gl.useProgram(pr);
    const buf = (data: Float32Array, name: string, size: number) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      const l = gl.getAttribLocation(pr, name);
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0);
    };
    buf(cloud, "aCloud", 3);
    buf(lat, "aLat", 2);
    buf(meta, "aMeta", 2);
    const U = (n: string) => gl.getUniformLocation(pr, n);
    const uP = U("uP");
    const uT = U("uT");
    const uAspect = U("uAspect");
    const uDpr = U("uDpr");
    const uInk = U("uInk");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let p = reduce ? 1 : 0;
    let running = false;
    let visible = true;
    let raf = 0;
    const t0 = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = cv.clientWidth;
      const H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform1f(uAspect, W / Math.max(1, H));
      gl.uniform1f(uDpr, dpr);
      gl.uniform2f(U("uOrigin"), (LMIN[0] + LMAX[0]) / 2, (LMIN[1] + LMAX[1]) / 2);
      gl.uniform2f(U("uLatMin"), LMIN[0], LMIN[1]);
      gl.uniform2f(U("uLatMax"), LMAX[0], LMAX[1]);
    };
    const draw = () => {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uP, p);
      gl.uniform1f(uT, reduce ? 0 : (performance.now() - t0) / 1000);
      gl.drawArrays(gl.POINTS, 0, N);
    };
    const recolor = () => {
      const c = (getComputedStyle(document.body).color.match(/\d+/g) ?? ["0", "0", "0"]).map(Number);
      gl.uniform3f(uInk, c[0] / 255, c[1] / 255, c[2] / 255);
      if (!running) draw();
    };
    recolorRef.current = recolor;
    const progress = () => {
      const r = stage.getBoundingClientRect();
      const total = stage.offsetHeight - window.innerHeight + headerH;
      // finish settling at 70% of the pin so its last stretch isn't dead scroll
      return total > 0 ? Math.min(1, Math.max(0, (headerH - r.top) / (total * 0.7))) : 1;
    };
    let last = performance.now();
    const loop = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const target = reduce ? 1 : progress();
      // frame-rate independent easing, snapping once close so it never feels like it lags
      p += (target - p) * (1 - Math.exp(-dt * 14));
      if (Math.abs(target - p) < 0.0005) p = target;
      stage.style.setProperty("--hp", p.toFixed(4));
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (!running) draw();
    });
    ro.observe(cv);
    const io = new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (visible && !document.hidden) start();
      else stop();
    });
    io.observe(cv);
    const onVisibility = () => (document.hidden ? stop() : visible && start());
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    recolor();
    draw();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      recolorRef.current = () => {};
    };
  }, [stageId]);

  // the body colour eases between themes over 0.4s; sample it now and once it settles
  useEffect(() => {
    recolorRef.current();
    const id = window.setTimeout(() => recolorRef.current(), 450);
    return () => window.clearTimeout(id);
  }, [resolvedTheme]);

  return <canvas ref={canvasRef} className="field" aria-hidden="true" />;
}
