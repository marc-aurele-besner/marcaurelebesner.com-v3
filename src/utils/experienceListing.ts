import type { ExperienceData } from "@/config/experience";
import { displayName, getProjectBySlug, type ProjectData } from "@/config/projects";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Jun 2025" → [2025, 5]; a bare year → January of that year; "Present" → null. */
export function parseMonth(value: string): [number, number] | null {
  const m = value.trim().match(/^(?:([A-Za-z]{3})\w*\s+)?(\d{4})$/);
  if (!m) return null;
  const month = m[1] ? MONTHS.indexOf(m[1].slice(0, 3)) : 0;
  return [Number(m[2]), Math.max(0, month)];
}

/** Inclusive length of a role, "1 yr 3 mo"; an open role counts up to `now`. */
export function formatDuration(start: string, end: string, now: Date = new Date()): string {
  const from = parseMonth(start);
  if (!from) return "";
  const to = parseMonth(end) ?? [now.getFullYear(), now.getMonth()];
  let months = (to[0] - from[0]) * 12 + (to[1] - from[1]) + 1;
  const years = Math.floor(months / 12);
  months %= 12;
  return [years ? `${years} ${years > 1 ? "yrs" : "yr"}` : "", months ? `${months} mo` : ""].filter(Boolean).join(" ");
}

/** "Palo Alto, California, United States" + remote → "Palo Alto, remote". */
export function shortLocation(exp: ExperienceData): string {
  if (exp.listing?.location) return exp.listing.location;
  const place = exp.location.split(",")[0].trim();
  if (place.toLowerCase() === "remote") return "Remote";
  return exp.type === "remote" ? `${place}, remote` : place;
}

/** "Senior Product Engineer, Apr 2024 → Lead Product Engineer, Apr 2025" for roles with several titles. */
export function promotionLine(exp: ExperienceData): string | null {
  if (!exp.positions || exp.positions.length < 2) return null;
  return [...exp.positions]
    .reverse()
    .map((p) => `${p.title}, ${p.startDate}`)
    .join(" → ");
}

export function isOngoing(exp: ExperienceData): boolean {
  return parseMonth(exp.endDate) === null;
}

export type RoleView = {
  slug: string;
  title: string;
  company: string;
  companyUrl?: string;
  start: string;
  end: string | null;
  location: string;
  promotion: string | null;
  summary: string;
  context?: string;
  highlights: string[];
  stack?: string;
  related: { slug: string; title: string }[];
  earlier: boolean;
};

/** What the home page list shows for one role: the short listing copy, falling back to the full record. */
export function toRoleView(exp: ExperienceData): RoleView {
  const l = exp.listing;
  return {
    slug: exp.slug,
    title: exp.title,
    company: exp.company,
    companyUrl: exp.companyUrl,
    start: exp.startDate,
    end: isOngoing(exp) ? null : exp.endDate,
    location: shortLocation(exp),
    promotion: promotionLine(exp),
    summary: l?.summary ?? exp.summary,
    context: l?.context,
    highlights: l?.highlights ?? exp.highlights,
    stack: l?.stack ?? exp.skills.join(", "),
    related: (l?.relatedProjects ?? [])
      .map((slug) => getProjectBySlug(slug))
      .filter((p): p is ProjectData => Boolean(p))
      .map((p) => ({ slug: p.slug, title: displayName(p) })),
    earlier: Boolean(l?.earlier),
  };
}


export type CareerTimeline = {
  /** One label per year on the axis. */
  years: number[];
  /** Start and length of each role, as fractions of the axis. */
  bars: [start: number, length: number][];
};

/** Places each role on an axis that runs from the first year to the end of the current one. */
export function careerTimeline(list: readonly Pick<ExperienceData, "startDate" | "endDate">[], now: Date = new Date()): CareerTimeline {
  const at = ([year, month]: [number, number]) => year + month / 12;
  const today: [number, number] = [now.getFullYear(), now.getMonth()];
  const spans = list.map((exp) => {
    const start = at(parseMonth(exp.startDate) ?? today);
    // the last month counts in full
    return [start, at(parseMonth(exp.endDate) ?? today) + 1 / 12] as const;
  });
  const first = Math.floor(Math.min(...spans.map(([start]) => start)));
  const years = Array.from({ length: today[0] - first + 1 }, (_, i) => first + i);
  return { years, bars: spans.map(([start, end]) => [(start - first) / years.length, (end - start) / years.length]) };
}
