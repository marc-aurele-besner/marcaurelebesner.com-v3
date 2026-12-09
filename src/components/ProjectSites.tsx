"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { siteShots, type ProjectSite } from "@/config/project-sites";

type Theme = "light" | "dark";

/** Looping recording matching the page theme; only the poster before hydration or with reduced motion. */
function SiteClip({ site }: { site: ProjectSite }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    setMounted(true);
    setReduced(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  }, []);
  const theme: Theme = resolvedTheme === "dark" ? "dark" : "light";

  useEffect(() => {
    const v = ref.current;
    if (!v || reduced || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [mounted, reduced, theme]);

  const alt = `${site.name} screen recording`;
  const poster = (t: Theme) => `/videos/${site.file}-${t}-poster.jpg`;

  if (!mounted || reduced) {
    return (
      <>
        <Image className="theme-light-only" src={poster("light")} alt={alt} width={1280} height={762} sizes="(max-width: 900px) 100vw, 1200px" />
        <Image className="theme-dark-only" src={poster("dark")} alt="" aria-hidden="true" width={1280} height={762} sizes="(max-width: 900px) 100vw, 1200px" />
      </>
    );
  }
  const base = `/videos/${site.file}-${theme}`;
  return (
    <video key={theme} ref={ref} muted loop playsInline preload="none" poster={poster(theme)} width={1280} height={762} aria-label={alt}>
      <source src={`${base}.webm`} type="video/webm" />
      <source src={`${base}.mp4`} type="video/mp4" />
    </video>
  );
}

/** More sites built under a project: a recording and screenshots per site, in both themes. */
export default function ProjectSites({ sites }: { sites: ProjectSite[] }) {
  if (sites.length === 0) return null;
  return (
    <section className="csites" aria-labelledby="sites-title">
      <h2 id="sites-title">More from this project</h2>
      {sites.map((site) => (
        <article key={site.file} className="csite">
          <h3>
            <a className="u" href={site.url} target="_blank" rel="noopener noreferrer">
              {site.name} ↗
            </a>
          </h3>
          <p>{site.text}</p>
          <div className="csite-clip">
            <SiteClip site={site} />
          </div>
          {(["light", "dark"] as const).map((theme) => (
            <ul key={theme} className={`csite-shots theme-${theme}-only`}>
              {siteShots(site, theme).map((shot) => (
                <li key={shot.src}>
                  <Image src={shot.src} alt={theme === "light" ? shot.alt : ""} aria-hidden={theme === "dark" ? true : undefined} width={1280} height={800} sizes="(max-width: 900px) 100vw, 400px" loading="lazy" />
                </li>
              ))}
            </ul>
          ))}
        </article>
      ))}
    </section>
  );
}
