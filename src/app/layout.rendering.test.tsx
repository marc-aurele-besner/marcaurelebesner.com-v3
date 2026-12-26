import RootLayout from "./layout";
import { renderToStaticMarkup } from "react-dom/server";
import * as siteConfigModule from "@/config/site";
import type React from "react";

// Mock next/font/google
vi.mock("next/font/google", () => ({
  __esModule: true,
  Geist: vi.fn(() => ({ variable: "mock-font", className: "mock-font" })),
  Geist_Mono: vi.fn(() => ({ variable: "mock-font", className: "mock-font" })),
}));

// Mock client components
vi.mock("@/components/ThemeProvider", () => ({
  default: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
vi.mock("@/components/MotionConfigProvider", () => ({
  default: ({ children }: React.PropsWithChildren) => <div>{children}</div>,
}));
vi.mock("@/components/EasterEggs", () => ({ default: () => <div>MockEasterEggs</div> }));
vi.mock("@/components/ScrollEffects", () => ({ default: () => null }));
vi.mock("@/components/SiteHeader", () => ({ default: () => <div>MockSiteHeader</div> }));
vi.mock("@/components/SiteFooter", () => ({ default: () => <div>MockSiteFooter</div> }));

// Mock GoogleAnalytics
vi.mock("@next/third-parties/google", () => ({
  GoogleAnalytics: ({ gaId }: { gaId: string }) => <div data-testid="ga-mock">{gaId}</div>,
}));

describe("RootLayout Rendering", () => {
  let originalGoogleAnalyticsId: string | undefined;

  const renderLayout = (children: React.ReactNode) =>
    renderToStaticMarkup(<RootLayout>{children}</RootLayout>);

  beforeEach(() => {
    // Store the original value and set a default mock value
    originalGoogleAnalyticsId = siteConfigModule.siteConfig.googleAnalyticsId;
    siteConfigModule.siteConfig.googleAnalyticsId = undefined; // Default to undefined for most tests
  });

  afterEach(() => {
    // Restore the original value after each test
    siteConfigModule.siteConfig.googleAnalyticsId = originalGoogleAnalyticsId;
    vi.restoreAllMocks();
  });

  it("should render children and mocked components", () => {
    const html = renderLayout(<div>Test Children</div>);
    expect(html).toContain("Test Children");
    expect(html).toContain("MockEasterEggs");
    expect(html).toContain("MockSiteHeader");
    expect(html).toContain("MockSiteFooter");
  });

  it("should render GoogleAnalytics if gaId is present", () => {
    siteConfigModule.siteConfig.googleAnalyticsId = "UA-TEST-GA-ID";
    const html = renderLayout(<div>Test Children</div>);
    expect(html).toContain("data-testid=\"ga-mock\"");
    expect(html).toContain("UA-TEST-GA-ID");
  });

  it("should not render GoogleAnalytics if gaId is not present", () => {
    const html = renderLayout(<div>Test Children</div>);
    expect(html).not.toContain("data-testid=\"ga-mock\"");
  });
});
