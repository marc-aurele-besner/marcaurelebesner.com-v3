"use client";

import { displayName, type ProjectData } from "@/config/projects";
import { matchesQuery } from "@/utils/search";
import { useEffect, useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";

export type TopicFilter = { slug: string; label: string; projects: string[] };

const SORTS = [
  { id: "", label: "Selected order" },
  { id: "newest", label: "Newest first" },
  { id: "name", label: "Name" },
] as const;
const TYPES = [
  { id: "", label: "Work and personal" },
  { id: "work", label: "Work" },
  { id: "personal", label: "Personal" },
] as const;

type Filters = { q: string; topic: string; type: string; sort: string };
const NONE: Filters = { q: "", topic: "", type: "", sort: "" };
const KEYS = Object.keys(NONE) as (keyof Filters)[];

const lastYear = (p: ProjectData) => Number((p.card?.year ?? p.updatedAt).match(/\d{4}/g)?.at(-1) ?? 0);

export function filterProjects(projects: readonly ProjectData[], topics: readonly TopicFilter[], filters: Filters): ProjectData[] {
  const topic = topics.find((t) => t.slug === filters.topic);
  const list = projects.filter(
    (p) =>
      (!topic || topic.projects.includes(p.slug)) &&
      (!filters.type || p.projectType === filters.type) &&
      matchesQuery(filters.q, `${displayName(p)} ${p.title} ${p.card?.tagline ?? ""} ${p.summary} ${p.badges.join(" ")}`),
  );
  if (filters.sort === "newest") list.sort((a, b) => lastYear(b) - lastYear(a));
  if (filters.sort === "name") list.sort((a, b) => displayName(a).localeCompare(displayName(b)));
  return list;
}

/** Every project, with search, filters and sorting. The filters live in the URL, so a filtered list can be shared and survives the back button. */
export default function ProjectBrowser({ projects, topics }: { projects: ProjectData[]; topics: TopicFilter[] }) {
  const [filters, setFilters] = useState(NONE);

  // read the URL after hydration: the static page always holds the full list
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const known: Record<string, (value: string) => boolean> = {
      q: () => true,
      topic: (v) => topics.some((t) => t.slug === v),
      type: (v) => TYPES.some((t) => t.id === v),
      sort: (v) => SORTS.some((t) => t.id === v),
    };
    const found = KEYS.flatMap((key) => {
      const value = params.get(key);
      return value && known[key](value) ? [[key, value]] : [];
    });
    if (found.length) setFilters({ ...NONE, ...Object.fromEntries(found) });
  }, [topics]);

  const change = (patch: Partial<Filters>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    const params = new URLSearchParams(KEYS.flatMap((key) => (next[key] ? [[key, next[key]]] : [])));
    window.history.replaceState(null, "", `${window.location.pathname}${params.size ? `?${params}` : ""}`);
  };

  const shown = useMemo(() => filterProjects(projects, topics, filters), [projects, topics, filters]);
  const chips = (key: "topic" | "type", options: readonly { id: string; label: string }[], label: string) => (
    <div className="chips" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={filters[key] === o.id} onClick={() => change({ [key]: o.id })}>
          {o.label}
        </button>
      ))}
    </div>
  );

  return (
    <section aria-label="All projects">
      <div className="tools">
        <div className="tools-line">
          <label>
            Find a project
            <input type="search" value={filters.q} placeholder="Name, stack or idea" onChange={(e) => change({ q: e.target.value })} />
          </label>
          <label>
            Sort
            <select value={filters.sort} onChange={(e) => change({ sort: e.target.value })}>
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        {chips("topic", [{ id: "", label: "All topics" }, ...topics.map((t) => ({ id: t.slug, label: t.label }))], "Topic")}
        {chips("type", TYPES, "Kind")}
        <p role="status">
          {shown.length} of {projects.length} projects
        </p>
      </div>
      {shown.length > 0 ? (
        <div className="work-grid">
          {shown.map((project) => (
            <ProjectCard key={project.slug} project={project} size="s4" />
          ))}
        </div>
      ) : (
        <div className="none">
          <h2>No projects match</h2>
          <p>Try fewer filters or another word.</p>
          <button type="button" className="btn alt" onClick={() => change(NONE)}>
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
