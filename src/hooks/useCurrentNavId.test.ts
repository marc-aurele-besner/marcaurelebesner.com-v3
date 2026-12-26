import { renderHook } from "@testing-library/react";
import { navIdForPath, useCurrentNavId } from "./useCurrentNavId";

let pathname = "/";
vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
}));

let observedId = "experience";
vi.mock("./useActiveSection", () => ({
  useActiveSection: () => ({ activeId: observedId }),
}));

describe("navIdForPath", () => {
  it.each([
    ["/projects", "work"],
    ["/projects/opendrift", "work"],
    ["/experience/antler-labs", "experience"],
    ["/contact", "contact"],
    ["/advisory", "advisory"],
    ["/open-source", "open-source"],
    ["/writing/some-note", "writing"],
  ])("maps %s to %s", (path, id) => {
    expect(navIdForPath(path)).toBe(id);
  });

  it("highlights nothing for pages outside the nav", () => {
    expect(navIdForPath("/about")).toBeNull();
  });

  it("returns null for unknown routes and the root", () => {
    expect(navIdForPath("/does-not-exist")).toBeNull();
    expect(navIdForPath("/")).toBeNull();
    expect(navIdForPath(null)).toBeNull();
  });
});

describe("useCurrentNavId", () => {
  it("uses the scroll-observed section on the home page", () => {
    pathname = "/";
    const { result } = renderHook(() => useCurrentNavId());
    expect(result.current).toBe("experience");
  });

  it("highlights nothing while the hero is in view", () => {
    pathname = "/";
    observedId = "hero";
    const { result } = renderHook(() => useCurrentNavId());
    expect(result.current).toBeNull();
    observedId = "experience";
  });

  it("uses the route on inner pages instead of the default section", () => {
    pathname = "/projects/opendrift";
    const { result } = renderHook(() => useCurrentNavId());
    expect(result.current).toBe("work");
  });

  it("highlights nothing on a 404", () => {
    pathname = "/missing";
    const { result } = renderHook(() => useCurrentNavId());
    expect(result.current).toBeNull();
  });
});
