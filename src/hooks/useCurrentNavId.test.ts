import { renderHook } from "@testing-library/react";
import { navIdForPath, useCurrentNavId } from "./useCurrentNavId";

let pathname = "/";
vi.mock("next/navigation", () => ({
  usePathname: () => pathname,
}));

vi.mock("./useActiveSection", () => ({
  useActiveSection: () => ({ activeId: "experience" }),
}));

describe("navIdForPath", () => {
  it.each([
    ["/projects", "projects"],
    ["/projects/opendrift", "projects"],
    ["/experience/antler-labs", "experience"],
    ["/contact", "contact"],
    ["/advisory", "advisory"],
  ])("maps %s to %s", (path, id) => {
    expect(navIdForPath(path)).toBe(id);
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

  it("uses the route on inner pages instead of the default section", () => {
    pathname = "/projects/opendrift";
    const { result } = renderHook(() => useCurrentNavId());
    expect(result.current).toBe("projects");
  });

  it("highlights nothing on a 404", () => {
    pathname = "/missing";
    const { result } = renderHook(() => useCurrentNavId());
    expect(result.current).toBeNull();
  });
});
