import { render, screen } from "@testing-library/react";
import InlineText from "./InlineText";

describe("InlineText", () => {
  it("renders code, internal links and external links", () => {
    const { container } = render(
      <p><InlineText text="Call `get_quote`, read [the note](/writing/x) or [npm](https://www.npmjs.com/)." /></p>,
    );
    expect(container).toHaveTextContent("Call get_quote, read the note or npm.");
    expect(container.querySelector("code")).toHaveTextContent("get_quote");
    expect(screen.getByRole("link", { name: "the note" })).toHaveAttribute("href", "/writing/x");
    expect(screen.getByRole("link", { name: "npm" })).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("leaves plain text alone", () => {
    const { container } = render(<p><InlineText text="Array[0] costs $1 (about)." /></p>);
    expect(container).toHaveTextContent("Array[0] costs $1 (about).");
  });
});
