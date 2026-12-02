"use client";

import { displayName, type ProjectData } from "@/config/projects";
import { trackProjectDetails } from "@/utils/analytics";
import { flipPlate, rememberPlate, takePlate } from "@/utils/plateFlip";
import { useTheme } from "next-themes";
import Link from "next/link";
import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import ProjectMedia, { projectStill } from "./ProjectMedia";

// one wide plate, then six halves (through MyMultisig and Chaptrly), then thirds
const sizeFor = (index: number) => (index === 0 ? "s12" : index < 7 ? "s6" : "s4");
const sizesFor = (size: string) =>
  size === "s12" ? "(max-width: 600px) 100vw, 70vw" : size === "s6" ? "(max-width: 600px) 100vw, 45vw" : "(max-width: 600px) 100vw, (max-width: 900px) 45vw, 30vw";

export function plateStyle(project: ProjectData): CSSProperties {
  const [light, dark] = project.card?.plate ?? ["#ececec", "#1c1c1c"];
  return { "--plate-l": light, "--plate-d": dark } as CSSProperties;
}

export default function WorkGrid({ projects, range }: { projects: ProjectData[]; range: string }) {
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
    <section id="work" aria-labelledby="work-title">
      <div className="sechead">
        <h2 id="work-title">Selected work</h2>
        <span>{range}</span>
      </div>
      <div className="work-grid" ref={gridRef}>
        {projects.map((project, i) => {
          const size = sizeFor(i);
          const name = displayName(project);
          return (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={`work-item ${size}`}
              data-slug={project.slug}
              style={plateStyle(project)}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                rememberPlate(project.slug, e.currentTarget.querySelector(".plate"));
                trackProjectDetails(project.title, project.slug);
              }}
            >
              <div className="plate">
                <ProjectMedia project={project} alt={`${name} interface`} sizes={sizesFor(size)} priority={i === 0} />
              </div>
              <div className="cap">
                <b>
                  {name}
                  <span className="arr" aria-hidden="true">
                    →
                  </span>
                </b>
                <span className="yr">{project.card?.year}</span>
                <p>{project.card?.tagline}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
