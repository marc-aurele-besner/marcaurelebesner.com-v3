import { getTopicBySlug, topics } from "@/config/topics";
import { ogImageSize } from "@/config/site";
import { renderTitleCard } from "@/utils/og-card";

export const size = ogImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return topics.map(({ slug }) => ({ slug }));
}

export default async function OGImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderTitleCard("Expertise", getTopicBySlug(slug)?.name ?? "Not found");
}
