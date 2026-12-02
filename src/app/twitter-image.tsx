import { ogImageSize } from "@/config/site";
import { ogImageAlt, renderOgCard } from "@/utils/og-card";

export const size = ogImageSize;

export const alt = ogImageAlt;

export const contentType = "image/png";

export default async function TwitterImage() {
  return renderOgCard();
}
