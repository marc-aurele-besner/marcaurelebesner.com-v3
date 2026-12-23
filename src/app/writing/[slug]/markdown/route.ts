import { getNoteBySlug, notes } from "@/config/notes";
import { siteConfig } from "@/config/site";
import { buildNoteMarkdown } from "@/utils/llms";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const note = getNoteBySlug((await params).slug);
  if (!note) return new Response("Not found", { status: 404 });

  return new Response(buildNoteMarkdown(note), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${siteConfig.url}/writing/${note.slug}>; rel="canonical"`,
    },
  });
}
