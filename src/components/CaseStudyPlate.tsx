"use client";

import type { ProjectData } from "@/config/projects";
import { flipPlate, rememberPlate, takePlate } from "@/utils/plateFlip";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import ProjectMedia, { projectStill } from "./ProjectMedia";
import { plateStyle } from "./ProjectCard";

const PLATE_ID = "case-plate";
const currentPlate = () => document.getElementById(PLATE_ID);

/** The case-study plate; grows out of the card (or the previous case study) that was clicked, then to the full width as you scroll. */
export function CaseStudyPlate({ project, alt }: { project: ProjectData; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    const rect = takePlate(project.slug);
    const plate = ref.current;
    if (!rect || !plate) return;
    // land at the top, with the plate at its starting width, before measuring where it ends up
    window.scrollTo({ top: 0, behavior: "instant" });
    plate.parentElement?.style.setProperty("--p", "0");
    requestAnimationFrame(() => flipPlate(rect, plate, projectStill(project, resolvedTheme === "dark" ? "dark" : "light")));
  }, [project.slug]);
  return (
    <div className="case-pin" data-fx="pin" style={plateStyle(project)}>
      <div className="plate" id={PLATE_ID} ref={ref}>
        <ProjectMedia project={project} alt={alt} sizes="(max-width: 600px) 100vw, 74vw" priority />
      </div>
    </div>
  );
}

/** "← All work": back to the grid, where this plate shrinks into its card. */
export function BackToWork({ slug, children, className }: { slug: string; children: ReactNode; className?: string }) {
  const router = useRouter();
  return (
    <Link
      href="/#work"
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        rememberPlate(`grid:${slug}`, currentPlate());
        router.push("/#work", { scroll: false });
      }}
    >
      {children}
    </Link>
  );
}

/** Link to the next case study; the current plate morphs into the next one. */
export function NextCaseLink({ slug, children, className }: { slug: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={`/projects/${slug}`}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        rememberPlate(slug, currentPlate());
      }}
    >
      {children}
    </Link>
  );
}
