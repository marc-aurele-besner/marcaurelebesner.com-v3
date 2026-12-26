"use client";

import { displayName, type ProjectData } from "@/config/projects";
import { trackProjectDetails } from "@/utils/analytics";
import { rememberPlate } from "@/utils/plateFlip";
import Link from "next/link";
import type { CSSProperties } from "react";
import ProjectMedia from "./ProjectMedia";

export type CardSize = "s12" | "s6" | "s4";

const imageSizes: Record<CardSize, string> = {
  s12: "(max-width: 600px) 100vw, 70vw",
  s6: "(max-width: 600px) 100vw, 45vw",
  s4: "(max-width: 600px) 100vw, (max-width: 900px) 45vw, 30vw",
};

export function plateStyle(project: ProjectData): CSSProperties {
  const [light, dark] = project.card?.plate ?? ["#ececec", "#1c1c1c"];
  return { "--plate-l": light, "--plate-d": dark } as CSSProperties;
}

/** Preview of a project: its clip or screenshot settles into the plate as the card scrolls in. */
export default function ProjectCard({
  project,
  size,
  text,
  priority = false,
}: {
  project: ProjectData;
  size: CardSize;
  /** Line under the name; the tagline by default. */
  text?: string;
  priority?: boolean;
}) {
  const name = displayName(project);
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`work-item ${size}`}
      data-slug={project.slug}
      data-fx="in"
      style={plateStyle(project)}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        rememberPlate(project.slug, e.currentTarget.querySelector(".plate"));
        trackProjectDetails(project.title, project.slug);
      }}
    >
      <div className="plate">
        <ProjectMedia project={project} alt={`${name} interface`} sizes={imageSizes[size]} priority={priority} />
      </div>
      <div className="cap">
        <b>
          {name}
          <span className="arr" aria-hidden="true">
            →
          </span>
        </b>
        <span className="yr">{project.card?.year}</span>
        <p>{text ?? project.card?.tagline}</p>
      </div>
    </Link>
  );
}
