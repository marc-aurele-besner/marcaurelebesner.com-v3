"use client";

import type { ProjectData } from "@/config/projects";
import { flipPlate, takePlate } from "@/utils/plateFlip";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import ProjectCard from "./ProjectCard";
import { projectStill } from "./ProjectMedia";

// one wide plate, then ten halves, then thirds
const sizeFor = (index: number) => (index === 0 ? "s12" : index < 11 ? "s6" : "s4");

/** Previews of every project on the home page. */
export default function WorkGrid({ projects }: { projects: ProjectData[] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();

  // coming back from a case study: bring its card into view and shrink the plate into it
  useEffect(() => {
    for (const project of projects) {
      const rect = takePlate(`grid:${project.slug}`);
      if (!rect) continue;
      const item = gridRef.current?.querySelector<HTMLElement>(`[data-slug="${project.slug}"]`);
      const plate = item?.querySelector<HTMLElement>(".plate");
      if (!item || !plate) return;
      item.scrollIntoView({ block: "center", behavior: "instant" });
      flipPlate(rect, plate, projectStill(project, resolvedTheme === "dark" ? "dark" : "light"));
      return;
    }
  }, []);

  return (
    <div className="work-grid" ref={gridRef}>
      {projects.map((project, i) => (
        <ProjectCard key={project.slug} project={project} size={sizeFor(i)} />
      ))}
    </div>
  );
}
