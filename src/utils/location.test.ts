import { formatLocation, locationRepeatsType, workTypeLabel } from "./location";

describe("formatLocation", () => {
  it("collapses a location that repeats the work type", () => {
    expect(formatLocation("Remote", "remote")).toBe("Remote");
  });

  it("joins a real place with the work type", () => {
    expect(formatLocation("Montreal, Quebec, Canada", "remote")).toBe("Montreal, Quebec, Canada · Remote");
    expect(formatLocation("Canada", "onsite")).toBe("Canada · On-site");
  });
});

describe("locationRepeatsType", () => {
  it("ignores case and whitespace", () => {
    expect(locationRepeatsType(" remote ", "remote")).toBe(true);
    expect(locationRepeatsType("France", "remote")).toBe(false);
  });
});

describe("workTypeLabel", () => {
  it("labels each work type", () => {
    expect(workTypeLabel("hybrid")).toBe("Hybrid");
  });

  it("falls back to the raw value for unknown types", () => {
    expect(workTypeLabel("Full-time")).toBe("Full-time");
    expect(formatLocation("Remote", "Full-time")).toBe("Remote · Full-time");
  });
});
