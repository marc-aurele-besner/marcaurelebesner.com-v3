import { render, screen } from "@testing-library/react";
import SectionHeading from "./SectionHeading";

describe("SectionHeading", () => {
  it("renders the heading", () => {
    render(<SectionHeading>Test Heading</SectionHeading>);
    expect(screen.getByRole("heading", { name: "Test Heading", level: 2 })).toBeInTheDocument();
  });

  it("renders the requested heading level", () => {
    render(<SectionHeading as="h1">Main</SectionHeading>);
    expect(screen.getByRole("heading", { name: "Main", level: 1 })).toBeInTheDocument();
  });
});
