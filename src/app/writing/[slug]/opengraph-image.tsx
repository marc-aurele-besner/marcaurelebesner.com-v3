import { getNoteBySlug, notes } from "@/config/notes";
import { ogImageSize } from "@/config/site";
import { renderTitleCard } from "@/utils/og-card";

export const size = ogImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

export default async function OGImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderTitleCard("Writing", getNoteBySlug(slug)?.title ?? "Not found");
}
