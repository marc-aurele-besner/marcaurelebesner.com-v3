import { experiences } from "@/config/experience";
import { formatDuration, parseMonth, promotionLine, shortLocation, toRoleView } from "./experienceListing";

const byslug = (slug: string) => experiences.find((e) => e.slug === slug)!;

describe("parseMonth", () => {
  it("reads month-year, bare years and open ends", () => {
    expect(parseMonth("Jun 2025")).toEqual([2025, 5]);
    expect(parseMonth("2022")).toEqual([2022, 0]);
    expect(parseMonth("Present")).toBeNull();
  });
});

describe("formatDuration", () => {
  it("counts both end months", () => {
    expect(formatDuration("Apr 2024", "Jun 2025")).toBe("1 yr 3 mo");
    expect(formatDuration("Aug 2019", "Nov 2019")).toBe("4 mo");
    expect(formatDuration("Feb 2022", "Jan 2024")).toBe("2 yrs");
  });

  it("counts an open role up to now", () => {
    expect(formatDuration("Jun 2025", "Present", new Date("2026-12-01T12:00:00Z"))).toBe("1 yr 7 mo");
  });
});

describe("shortLocation", () => {
  it("keeps the city and says when the role was remote", () => {
    expect(shortLocation(byslug("autonomys"))).toBe("Palo Alto, remote");
    expect(shortLocation(byslug("antler-labs"))).toBe("Remote");
    expect(shortLocation(byslug("youtube"))).toBe("Canada");
  });

  it("prefers the listing override", () => {
    expect(shortLocation(byslug("payfacto"))).toBe("Montreal");
  });
});

describe("promotionLine", () => {
  it("lists titles oldest first", () => {
    expect(promotionLine(byslug("autonomys"))).toBe("Senior Product Engineer, Apr 2024 → Lead Product Engineer, Apr 2025");
    expect(promotionLine(byslug("gluwa"))).toBeNull();
  });
});

describe("toRoleView", () => {
  it("uses the listing copy and resolves related projects to their card names", () => {
    const view = toRoleView(byslug("autonomys"));
    expect(view.summary).toBe(byslug("autonomys").listing?.summary);
    expect(view.end).toBe("Jun 2025");
    expect(view.related).toEqual([
      { slug: "autonomys-auto-sdk", title: "Auto-SDK" },
      { slug: "astral-block-explorer", title: "Astral" },
    ]);
  });

  it("marks an ongoing role and the earlier roles", () => {
    expect(toRoleView(byslug("antler-labs")).end).toBeNull();
    expect(toRoleView(byslug("youtube")).earlier).toBe(true);
  });
});
