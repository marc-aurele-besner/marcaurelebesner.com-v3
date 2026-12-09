import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { projectSites, siteShots } from "./project-sites";
import { getProjectBySlug } from "./projects";

describe("project sites", () => {
  it("belong to a real project and point at files that exist in both themes", () => {
    for (const [slug, sites] of Object.entries(projectSites)) {
      expect(getProjectBySlug(slug), slug).toBeDefined();
      for (const site of sites) {
        const files = (["light", "dark"] as const).flatMap((theme) => [
          `videos/${site.file}-${theme}.mp4`,
          `videos/${site.file}-${theme}.webm`,
          `videos/${site.file}-${theme}-poster.jpg`,
          ...siteShots(site, theme).map((s) => s.src.replace(/^\//, "")),
        ]);
        for (const f of files) expect(existsSync(join(process.cwd(), "public", f)), f).toBe(true);
      }
    }
  });
});
