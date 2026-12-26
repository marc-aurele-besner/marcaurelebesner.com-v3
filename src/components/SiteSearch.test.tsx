import { fireEvent, render, screen } from "@testing-library/react";
import { buildSearchIndex } from "@/utils/siteSearch";
import SiteSearch from "./SiteSearch";

const respond = (ok: boolean) => vi.fn(async () => ({ ok, status: ok ? 200 : 500, json: async () => buildSearchIndex() }));

describe("SiteSearch", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("opens with / and finds a project", async () => {
    const fetchMock = respond(true);
    vi.stubGlobal("fetch", fetchMock);
    render(<SiteSearch />);
    expect(fetchMock).not.toHaveBeenCalled();
    fireEvent.keyDown(window, { key: "/" });
    expect(document.querySelector("dialog")).toHaveAttribute("open");
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "payxor" } });
    const hits = await screen.findAllByRole("link");
    expect(hits[0]).toHaveAttribute("href", "/projects/payxor");
  });

  it("does not take / away from a form field", () => {
    render(
      <>
        <textarea aria-label="Message" />
        <SiteSearch />
      </>,
    );
    fireEvent.keyDown(screen.getByLabelText("Message"), { key: "/" });
    expect(document.querySelector("dialog")).not.toHaveAttribute("open");
  });

  it("offers a retry when the index does not load", async () => {
    vi.stubGlobal("fetch", respond(false));
    render(<SiteSearch />);
    fireEvent.click(screen.getByRole("button", { name: /^Search/ }));
    expect(await screen.findByText("Search did not load.")).toBeInTheDocument();
    vi.stubGlobal("fetch", respond(true));
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("link", { name: /OpenDrift$/ })).toBeInTheDocument();
  });
});
