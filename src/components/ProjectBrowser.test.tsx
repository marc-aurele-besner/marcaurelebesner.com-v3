import { fireEvent, render, screen } from "@testing-library/react";
import { getSelectedWork } from "@/config/projects";
import { topics } from "@/config/topics";
import ProjectBrowser from "./ProjectBrowser";

const filters = topics.map((t) => ({ slug: t.slug, label: t.shortName ?? t.name, projects: t.work.map((w) => w.slug) }));
const projects = getSelectedWork();
const cards = () => [...document.querySelectorAll("[data-slug]")].map((el) => el.getAttribute("data-slug"));
const show = () => render(<ProjectBrowser projects={projects} topics={filters} />);

describe("ProjectBrowser", () => {
  beforeEach(() => window.history.replaceState(null, "", "/projects"));

  it("starts with every project", () => {
    show();
    expect(cards()).toEqual(projects.map((p) => p.slug));
  });

  it("filters by topic and keeps the choice in the URL", () => {
    show();
    fireEvent.click(screen.getByRole("button", { name: "Smart contracts" }));
    const expected = topics.find((t) => t.slug === "smart-contracts")!.work.map((w) => w.slug);
    expect(cards().toSorted()).toEqual(expected.toSorted());
    expect(screen.getByRole("status")).toHaveTextContent(`${expected.length} of ${projects.length} projects`);
    expect(window.location.search).toBe("?topic=smart-contracts");
  });

  it("restores filters from the URL and ignores unknown ones", () => {
    window.history.replaceState(null, "", "/projects?q=multisig&topic=nope");
    show();
    expect(screen.getByRole("searchbox")).toHaveValue("multisig");
    expect(screen.getByRole("button", { name: "All topics" })).toHaveAttribute("aria-pressed", "true");
    expect(cards()).toContain("mymultisig");
    expect(cards().length).toBeLessThan(projects.length);
  });

  it("sorts, then recovers from an empty result", () => {
    show();
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "name" } });
    expect(cards()[0]).toBe("ai3-info");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "zzz" } });
    expect(screen.getByRole("heading", { name: "No projects match" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(cards()).toHaveLength(projects.length);
    expect(window.location.search).toBe("");
  });
});
