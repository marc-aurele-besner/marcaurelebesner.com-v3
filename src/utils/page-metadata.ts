import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

/** Metadata for a content page: canonical, share tags and a title that fits in results. */
export function pageMetadata({
  title,
  description,
  path,
  article,
  types,
  ownImage,
}: {
  title: string;
  description: string;
  path: string;
  article?: { published: string; updated: string };
  types?: NonNullable<Metadata["alternates"]>["types"];
  /** Set when the route has its own opengraph-image and twitter-image files. */
  ownImage?: boolean;
}): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  return {
    // Keep the <title> within 70 characters: drop the site-name suffix when it would overflow.
    title: fullTitle.length > 70 ? { absolute: title } : title,
    description,
    alternates: { canonical: path, ...(types && { types }) },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      ...(!ownImage && { images: ["/opengraph-image"] }),
      ...(article
        ? {
            type: "article" as const,
            publishedTime: article.published,
            modifiedTime: article.updated,
            authors: [siteConfig.url],
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      creator: siteConfig.twitterHandle,
      ...(!ownImage && { images: ["/twitter-image"] }),
    },
  };
}
