import { advisoryServices } from "@/config/advisory";
import { experiences } from "@/config/experience";
import { notes } from "@/config/notes";
import { getOpenSourceGroups, isNpmPackage } from "@/config/open-source";
import { displayName, getSelectedWork } from "@/config/projects";
import { topics } from "@/config/topics";

/** Built on the server and served as `/search-index.json`, so the content configs stay out of the client bundle. */
export function buildSearchIndex(): SearchEntry[] {
  return [
    ...getSelectedWork().map((p) => ({
      kind: "Project",
      title: displayName(p),
      href: `/projects/${p.slug}`,
      text: `${p.title} ${p.card?.tagline ?? ""} ${p.summary} ${p.badges.join(" ")}`,
    })),
    ...topics.map((t) => ({ kind: "Expertise", title: t.name, href: `/expertise/${t.slug}`, text: t.description })),
    ...notes.map((n) => ({ kind: "Note", title: n.title, href: `/writing/${n.slug}`, text: n.description })),
    ...getOpenSourceGroups().flatMap((group) =>
      group.items.map((item) => ({
        kind: isNpmPackage(item) ? "Package" : "Repository",
        title: item.name,
        href: item.href,
        text: `${item.text} ${group.heading}`,
      })),
    ),
    ...experiences.map((e) => ({
      kind: "Role",
      title: `${e.title}, ${e.company}`,
      href: `/experience/${e.slug}`,
      text: `${e.summary} ${e.skills.join(" ")}`,
    })),
    ...advisoryServices.map((s) => ({ kind: "Service", title: s.name, href: "/advisory", text: s.description })),
    { kind: "Page", title: "About", href: "/about", text: "Biography, facts and official profiles" },
    { kind: "Page", title: "Contact", href: "/contact", text: "Send a message, email, hire" },
  ];
}

export type SearchEntry = {
  kind: string;
  title: string;
  href: string;
  /** Extra words to match, not shown. */
  text: string;
};
