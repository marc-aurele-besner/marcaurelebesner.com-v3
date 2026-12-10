"use client";

import type { ProjectData } from "@/config/projects";
import { useTheme } from "next-themes";
import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

type Theme = "light" | "dark";

export const clipPoster = (file: string, theme: Theme) => `/videos/${file}-${theme}-poster.jpg`;

/**
 * A `<video poster>` is fetched as-is, so route it through the Next image optimizer
 * (AVIF/WebP, resized) instead of shipping the full JPEG for every clip.
 */
function optimizedPoster(file: string, theme: Theme): string {
  return getImageProps({ src: clipPoster(file, theme), alt: "", width: 900, height: 535, sizes: "(max-width: 900px) 100vw, 60vw" }).props.src;
}

/** The image to show for a project in a given theme: the clip poster when there is a clip, else the still. */
export function projectStill(project: ProjectData, theme: Theme): string {
  return project.card?.clip ? clipPoster(project.card.clip.file, theme) : project.imageSrc;
}

/**
 * The screenshot inside a plate. Projects with a clip loop it while in view; the clip and
 * its poster always match the page theme, so a dark page never flashes a light recording.
 * Before hydration (and with reduced motion) only the theme's poster is shown.
 */
export default function ProjectMedia({
  project,
  alt,
  sizes,
  priority = false,
}: {
  project: ProjectData;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  const clip = project.card?.clip;
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [reduced, setReduced] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    setMounted(true);
    setReduced(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
  }, []);
  const theme: Theme = resolvedTheme === "dark" ? "dark" : "light";

  // play only while at least 40% visible
  useEffect(() => {
    const v = videoRef.current;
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

  if (!clip) {
    return (
      <Image src={project.imageSrc} alt={alt} width={900} height={500} sizes={sizes} priority={priority} />
    );
  }

  if (!mounted || reduced) {
    // both posters are in the markup; CSS shows the one for the current theme
    return (
      <>
        <Image className="theme-light-only" src={clipPoster(clip.file, "light")} alt={alt} width={900} height={535} sizes={sizes} priority={priority} />
        <Image className="theme-dark-only" src={clipPoster(clip.file, "dark")} alt="" aria-hidden="true" width={900} height={535} sizes={sizes} priority={priority} />
      </>
    );
  }

  const base = `/videos/${clip.file}-${theme}`;
  return (
    <video
      key={theme}
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      poster={optimizedPoster(clip.file, theme)}
      width={900}
      height={535}
      aria-label={alt}
    >
      {clip.webm && <source src={`${base}.webm`} type="video/webm" />}
      <source src={`${base}.mp4`} type="video/mp4" />
    </video>
  );
}
