import { siteConfig } from "@/config/site";

type LayoutModule = typeof import("./layout");

// Mock next/font/google
vi.mock("next/font/google", () => ({
  __esModule: true,
  Geist: vi.fn(() => ({ variable: "mock-font", className: "mock-font" })),
  Geist_Mono: vi.fn(() => ({ variable: "mock-font", className: "mock-font" })),
}));

describe("Layout Metadata", () => {
  let metadata: LayoutModule["metadata"];
  let viewport: LayoutModule["viewport"];

  beforeAll(async () => {
    const layoutModule = await vi.importActual<typeof import("./layout")>("./layout");
    metadata = layoutModule.metadata;
    viewport = layoutModule.viewport;
  });

  describe("verification tags", () => {
    it("omits verification tags when env vars are not set", () => {
      expect(metadata.verification?.google).toBeUndefined();
      expect(metadata.verification?.other?.["msvalidate.01"]).toBeUndefined();
    });
  });

  it("should have correct viewport settings", () => {
    expect(viewport).toEqual({
      width: "device-width",
      initialScale: 1,
      maximumScale: 5,
      viewportFit: "cover",
      themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#0e0e0e" },
      ],
    });
  });

  it("should have correct metadata settings", () => {
    // Mock the URL object since it's used in metadataBase
    const mockURL = new URL(siteConfig.url);
    vi.stubGlobal("URL", mockURL);

    expect(metadata.metadataBase).toEqual(mockURL);
    expect(metadata.title).toEqual({
      default: `${siteConfig.name} — ${siteConfig.role}`,
      template: `%s | ${siteConfig.name}`,
    });
    expect(metadata.description).toBe(siteConfig.description);
    expect(metadata.keywords).toEqual(siteConfig.keywords);
    // Each page sets its own canonical; the layout must not claim "/" for all.
    expect(metadata.alternates).toBeUndefined();
    expect(metadata.authors).toEqual([{ name: siteConfig.name, url: siteConfig.url }]);
    expect(metadata.creator).toBe(siteConfig.name);
    expect(metadata.applicationName).toBe(siteConfig.name);
    expect(metadata.referrer).toBe("origin-when-cross-origin");
    expect(metadata.formatDetection).toEqual({ telephone: false });
    expect(metadata.manifest).toBe("/manifest.webmanifest");
    expect(metadata.robots).toEqual({
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    });
    expect(metadata.icons).toEqual({
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon.svg", type: "image/svg+xml" },
      ],
      shortcut: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    });
    expect(metadata.openGraph).toEqual({
      url: "/",
      siteName: siteConfig.name,
      type: "website",
      title: `${siteConfig.name} — ${siteConfig.role}`,
      description: siteConfig.description,
      images: ["/opengraph-image"],
    });
    expect(metadata.twitter).toEqual({
      card: "summary_large_image",
      creator: siteConfig.twitterHandle,
      title: `${siteConfig.name} — ${siteConfig.role}`,
      description: siteConfig.description,
      images: ["/twitter-image"],
    });
  });
});
