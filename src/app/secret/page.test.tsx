import { render, screen } from "@testing-library/react";
import SecretPage, { metadata } from "./page";

// Mock the SecretScene component
vi.mock("@/components/SecretScene", () => ({ default: () => <div>MockSecretScene</div> }));

describe("SecretPage", () => {
  it("should have correct metadata", () => {
    expect(metadata).toEqual({
      robots: { index: false, follow: false },
      alternates: { canonical: "/secret" },
    });
  });

  it("should render correctly", async () => {
    render(<SecretPage />);

    // SecretScene is loaded through next/dynamic, so it appears asynchronously.
    expect(await screen.findByText("MockSecretScene")).toBeInTheDocument();
    expect(
      screen.getByText("This page is off the main path. Thanks for finding it.")
    ).toBeInTheDocument();
  });
});
