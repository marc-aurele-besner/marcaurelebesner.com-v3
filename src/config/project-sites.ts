/**
 * Other sites shown inside a project's case study, each with a screen recording and
 * screenshots in both themes. Files: public/videos/<file>-<light|dark>.mp4 (+ .webm,
 * -poster.jpg) and public/images/projects/shots/<file>-<light|dark>-<n>.webp (1280x800).
 */
export interface ProjectSite {
  name: string;
  url: string;
  text: string;
  /** Base name of the clip and screenshot files. */
  file: string;
  /** Alt text of each screenshot, in display order. */
  shots: string[];
}

export const projectSites: Record<string, ProjectSite[]> = {
  opendrift: [
    {
      name: "RepoVitals",
      url: "https://repovitals.dev",
      text: "Scores how well a repository is set up for AI coding agents: five categories, a score, and what to add, fix and delete.",
      file: "repovitals",
      shots: [
        "RepoVitals home page: vital signs for every repo",
        "A sample checkup report in the terminal-style hero",
        "Three layers shipped in order, starting with the checkup",
      ],
    },
    {
      name: "Bedtime Whitepaper",
      url: "https://bedtimewhitepaper.com",
      text: "Crypto whitepapers retold as bedtime stories: satire for adults, with a read-along player and a library of picture books.",
      file: "bedtimewhitepaper",
      shots: [
        "Bedtime Whitepaper home page with tonight's story player",
        "The library of twelve whitepapers retold as stories",
        "The books: one picture book per project",
      ],
    },
  ],
};

export function getProjectSites(slug: string): ProjectSite[] {
  return projectSites[slug] ?? [];
}

export function siteShots(site: ProjectSite, theme: "light" | "dark") {
  return site.shots.map((alt, i) => ({
    src: `/images/projects/shots/${site.file}-${theme}-${i + 1}.webp`,
    alt,
  }));
}
