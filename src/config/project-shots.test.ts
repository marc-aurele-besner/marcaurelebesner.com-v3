import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { projects } from "./projects";
import { getProjectShots } from "./project-shots";

describe("project shots", () => {
  it("points every screenshot at a file that exists, with alt text", () => {
    let total = 0;
    for (const p of projects) {
      for (const shot of getProjectShots(p.slug)) {
        total++;
        expect(shot.alt.length, shot.src).toBeGreaterThan(10);
        expect(existsSync(join(process.cwd(), "public", shot.src)), shot.src).toBe(true);
        if (shot.darkSrc) expect(existsSync(join(process.cwd(), "public", shot.darkSrc)), shot.darkSrc).toBe(true);
      }
    }
    expect(total).toBeGreaterThan(0);
  });

  it("returns nothing for a project without screenshots", () => {
    expect(getProjectShots("golf-alpine")).toEqual([]);
  });
});
