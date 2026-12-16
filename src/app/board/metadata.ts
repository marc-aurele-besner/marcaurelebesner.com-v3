import { siteConfig } from "@/config/site";
import type { Metadata } from "next";

export function boardMetadata(title: string, description: string, url: string): Metadata {
  const socialTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: socialTitle,
      description,
      siteName: siteConfig.name,
      type: "website",
      url,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      creator: siteConfig.twitterHandle,
      images: ["/twitter-image"],
    },
  };
}
